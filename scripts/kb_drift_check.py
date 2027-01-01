#!/usr/bin/env python3
"""
BandMath Knowledge Base — Deterministic Main-Push Drift Tripwire & Currency Scorer (B2-860)

Reads the canonical watermark state from BandMath-Docs/scripts/kb_sync_state.json,
inspects watermark..HEAD across all 5 BandMath repositories for:
  1. User-facing changes since the last KB audit (with an already-done 0-token guard),
  2. EN vs. i18n locale parity (fr primary gating; es/de/pl tracked),
  3. Regression test coverage on behavioral feat/fix commits (Rule 3: 1 Bug/Feature = 1 Test),
  4. Rolling Mission Control KB Currency Score JSON (BandMath-Admin/public/kb_currency.json).

Python 3.9+ compatible, stdlib only.
"""
from __future__ import annotations

import argparse
import datetime
import json
import os
import re
import subprocess
import sys
from pathlib import Path
from typing import Any, Dict, List, Optional, Set, Tuple

DEFAULT_BANDMATH_ROOT = Path("/Users/tomhome/Development/BandMath")
DEFAULT_DOCS_ROOT = DEFAULT_BANDMATH_ROOT / "BandMath-Docs"
DEFAULT_STATE_FILE = DEFAULT_DOCS_ROOT / "scripts" / "kb_sync_state.json"
DEFAULT_CURRENCY_JSON_OUT = (
    DEFAULT_BANDMATH_ROOT
    / "BandMath-Backend"
    / "BandMath-Admin"
    / "public"
    / "kb_currency.json"
)

TICKET_RE = re.compile(r"\b(B2-\d+)\b", re.IGNORECASE)
EXEMPT_PREFIX_RE = re.compile(r"^\s*(?:docs|chore|style)\b", re.IGNORECASE)
KB_DRIFT_EXEMPT_PREFIX_RE = re.compile(
    r"^\s*(?:docs|chore|style|fix|perf|test)\b", re.IGNORECASE
)
KB_IMPACT_TAG_RE = re.compile(r"\bkb-impact\b", re.IGNORECASE)
L10N_SUBJECT_RE = re.compile(r"\b(?:localize|l10n|i18n)\b", re.IGNORECASE)

USER_FACING_PREFIXES: Dict[str, Tuple[str, ...]] = {
    "BandMathApp": (
        "lib/pages/",
        "lib/components/",
        "lib/l10n/",
        "lib/widgets/",
        "lib/flutter_flow/nav/",
    ),
    "BandMath-WebCheckout": (
        "src/app/",
        "src/components/",
        "src/lib/i18n.ts",
        "public/",
    ),
    "BandMath-Backend": (
        "BandMath-Web/src/",
        "docs/MASTER_FEATURE_MATRIX.md",
        "supabase/functions/transactional-emails/",
        "supabase/migrations/",
    ),
    "BandMath-Docs": (
        "docs/",
        "i18n/",
        "scripts/design-audit-sync-map.json",
        "src/data/bandmath_bot_config.json",
    ),
}

MARKETING_IGNORED_DATA = {
    "src/data/kb_search_index.json",
    "src/data/bandmath_bot_config.json",
}

ALL_LOCALES = ("fr", "es", "de", "pl", "it")
PRIMARY_LOCALES = {"fr"}
LOCALE_PARITY_EXEMPT_PREFIXES = ("Touring_Playbooks/",)


def run_git(repo_dir: Path, args: List[str]) -> Tuple[int, str, str]:
    proc = subprocess.run(
        ["git", "-C", str(repo_dir), *args],
        capture_output=True,
        text=True,
        check=False,
    )
    return proc.returncode, proc.stdout.strip(), proc.stderr.strip()


def is_user_facing_path(repo_name: str, file_path: str) -> bool:
    prefixes = USER_FACING_PREFIXES.get(repo_name, ())
    return any(file_path == p or file_path.startswith(p) for p in prefixes)


def is_kb_drift_relevant_commit(repo_name: str, commit: Dict[str, Any]) -> bool:
    if not commit["userFacingFiles"]:
        return False
    if repo_name == "BandMath-Docs":
        return True
    subject = commit["subject"]
    if KB_IMPACT_TAG_RE.search(subject):
        return True
    if KB_DRIFT_EXEMPT_PREFIX_RE.match(subject):
        return False
    return True


def is_test_file(repo_name: str, file_path: str) -> bool:
    if repo_name == "BandMathApp":
        return (
            file_path.startswith("test/")
            or file_path.startswith("integration_test/")
            or file_path.endswith("_test.dart")
        )
    if repo_name == "BandMath-WebCheckout":
        return (
            file_path.startswith("tests/")
            or file_path.endswith(".test.ts")
            or file_path.endswith(".test.tsx")
            or file_path.endswith(".spec.ts")
        )
    if repo_name == "BandMath-Backend":
        return (
            file_path.startswith("supabase/tests/")
            or file_path.endswith(".test.ts")
            or file_path.endswith(".spec.ts")
            or file_path.endswith("_test.sql")
        )
    if repo_name == "BandMath-Docs":
        return (
            file_path.startswith("scripts/test-")
            and file_path.endswith(".mjs")
        ) or (
            file_path.startswith("scripts/test_")
            and file_path.endswith(".py")
        )
    return (
        "/tests/" in f"/{file_path}"
        or "/test/" in f"/{file_path}"
        or file_path.endswith(".test.ts")
        or file_path.endswith(".test.mjs")
        or file_path.endswith("_test.py")
    )


def is_behavioral_file(repo_name: str, file_path: str) -> bool:
    if is_test_file(repo_name, file_path):
        return False
    if file_path.endswith(".md") or file_path.endswith(".css"):
        return False
    if repo_name == "BandMathApp":
        return file_path.startswith("lib/") and not file_path.startswith("lib/l10n/")
    if repo_name == "BandMath-WebCheckout":
        return file_path.startswith("src/") and file_path != "src/lib/i18n.ts"
    if repo_name == "BandMath-Backend":
        return (
            file_path.startswith("supabase/migrations/")
            or file_path.startswith("supabase/functions/")
            or file_path.startswith("BandMath-Web/src/")
        )
    return False


def parse_git_log(
    repo_dir: Path, repo_name: str, watermark_sha: str, target_ref: str
) -> Dict[str, Any]:
    if not repo_dir.is_dir():
        return {"repo": repo_name, "error": f"Repo directory missing: {repo_dir}"}

    rc_head, head_short, err_head = run_git(
        repo_dir, ["rev-parse", "--short", target_ref]
    )
    if rc_head != 0:
        return {
            "repo": repo_name,
            "error": f"Failed to resolve {target_ref}: {err_head}",
        }

    rc_base, _, err_base = run_git(
        repo_dir, ["rev-parse", "--verify", f"{watermark_sha}^{{commit}}"]
    )
    if rc_base != 0:
        return {
            "repo": repo_name,
            "headSha": head_short,
            "watermarkSha": watermark_sha,
            "error": f"Watermark SHA not found: {watermark_sha} ({err_base})",
        }

    rc_log, log_out, err_log = run_git(
        repo_dir,
        [
            "log",
            "--format=__COMMIT__%n%H%x1f%h%x1f%ct%x1f%s",
            "--name-only",
            f"{watermark_sha}..{target_ref}",
        ],
    )
    if rc_log != 0:
        return {
            "repo": repo_name,
            "headSha": head_short,
            "watermarkSha": watermark_sha,
            "error": f"git log failed: {err_log}",
        }

    commits: List[Dict[str, Any]] = []
    current: Optional[Dict[str, Any]] = None
    for raw_line in log_out.splitlines():
        line = raw_line.strip()
        if not line:
            continue
        if line == "__COMMIT__":
            if current is not None:
                commits.append(current)
            current = None
            continue
        if "\x1f" in line and current is None:
            parts = line.split("\x1f", 3)
            if len(parts) == 4:
                full_sha, short_sha, ts_str, subject = parts
                tickets = sorted(set(t.upper() for t in TICKET_RE.findall(subject)))
                current = {
                    "sha": short_sha,
                    "fullSha": full_sha,
                    "timestamp": int(ts_str),
                    "subject": subject,
                    "tickets": tickets,
                    "files": [],
                    "userFacingFiles": [],
                    "testFiles": [],
                    "behavioralFiles": [],
                }
            continue
        if current is not None:
            current["files"].append(line)
            if is_user_facing_path(repo_name, line):
                current["userFacingFiles"].append(line)
            if is_test_file(repo_name, line):
                current["testFiles"].append(line)
            if is_behavioral_file(repo_name, line):
                current["behavioralFiles"].append(line)

    if current is not None:
        commits.append(current)

    uf_commits = [c for c in commits if is_kb_drift_relevant_commit(repo_name, c)]
    return {
        "repo": repo_name,
        "watermarkSha": watermark_sha,
        "headSha": head_short,
        "totalCommits": len(commits),
        "userFacingCommitCount": len(uf_commits),
        "commits": commits,
        "userFacingCommits": uf_commits,
    }


def scan_locale_parity(docs_root: Path, strict_all: bool = False) -> Dict[str, Any]:
    en_root = docs_root / "docs"
    if not en_root.is_dir():
        return {
            "error": f"EN docs root missing: {en_root}",
            "totalEn": 0,
            "primaryLocaleParityOk": False,
            "allLocalesParityOk": False,
            "locales": {},
        }

    en_files = sorted(
        p.relative_to(en_root).as_posix()
        for p in en_root.rglob("*.md")
        if not any(
            p.relative_to(en_root).as_posix().startswith(prefix)
            for prefix in LOCALE_PARITY_EXEMPT_PREFIXES
        )
    )
    en_set = set(en_files)
    total_en = len(en_files)

    locales_report: Dict[str, Any] = {
        "en": {
            "count": total_en,
            "total": total_en,
            "pct": 100.0 if total_en else 0.0,
            "missing": [],
            "extra": [],
            "isPrimary": True,
        }
    }

    for loc in ALL_LOCALES:
        loc_root = docs_root / "i18n" / loc / "docusaurus-plugin-content-docs" / "current"
        if loc_root.is_dir():
            loc_set = set(
                p.relative_to(loc_root).as_posix()
                for p in loc_root.rglob("*.md")
                if not any(
                    p.relative_to(loc_root).as_posix().startswith(prefix)
                    for prefix in LOCALE_PARITY_EXEMPT_PREFIXES
                )
            )
        else:
            loc_set = set()
        missing = sorted(en_set - loc_set)
        extra = sorted(loc_set - en_set)
        matched = len(en_set & loc_set)
        pct = round((matched / total_en) * 100.0, 1) if total_en else 100.0
        locales_report[loc] = {
            "count": len(loc_set),
            "total": total_en,
            "pct": pct,
            "missing": missing,
            "extra": extra,
            "isPrimary": loc in PRIMARY_LOCALES,
        }

    primary_ok = all(
        len(locales_report[loc]["missing"]) == 0
        for loc in PRIMARY_LOCALES
        if loc in locales_report
    )
    all_ok = all(
        len(locales_report[loc]["missing"]) == 0
        for loc in ALL_LOCALES
        if loc in locales_report
    )
    effective_ok = all_ok if strict_all else primary_ok

    return {
        "totalEn": total_en,
        "primaryLocaleParityOk": primary_ok,
        "allLocalesParityOk": all_ok,
        "localeParityOk": effective_ok,
        "locales": locales_report,
    }


def evaluate_regression_coverage(
    repo_reports: Dict[str, Dict[str, Any]]
) -> Dict[str, Any]:
    checked_commits: List[Dict[str, Any]] = []
    missing_test_commits: List[Dict[str, Any]] = []

    for repo_name, rep in repo_reports.items():
        if repo_name == "BandMath-Docs" or "error" in rep:
            continue
        commits = rep.get("commits", [])
        tickets_with_tests: Set[str] = set()
        for c in commits:
            if c["testFiles"]:
                tickets_with_tests.update(c["tickets"])

        for c in commits:
            subj = c["subject"]
            files = c["files"]
            behavioral = c["behavioralFiles"]

            if c["testFiles"]:
                status = "covered"
                reason = "commit_has_tests"
            elif EXEMPT_PREFIX_RE.match(subj):
                status = "exempt"
                reason = "docs_chore_or_style"
            elif not behavioral:
                status = "exempt"
                reason = "non_behavioral_copy_or_asset"
            elif L10N_SUBJECT_RE.search(subj) and any(
                f.startswith("lib/l10n/") or f.endswith(".arb") for f in files
            ):
                status = "exempt"
                reason = "l10n_copy_fix"
            elif any(t in tickets_with_tests for t in c["tickets"]):
                status = "covered"
                reason = "ticket_batch_has_tests"
            else:
                status = "missing_test"
                reason = "behavioral_change_without_test"

            entry = {
                "repo": repo_name,
                "sha": c["sha"],
                "subject": subj,
                "tickets": c["tickets"],
                "behavioralFiles": behavioral,
                "status": status,
                "reason": reason,
            }
            checked_commits.append(entry)
            if status == "missing_test":
                missing_test_commits.append(entry)

    return {
        "regressionCoverageOk": len(missing_test_commits) == 0,
        "checkedCount": len(checked_commits),
        "missingTestCommits": missing_test_commits,
        "commits": checked_commits,
    }


def evaluate_drift(
    state: Dict[str, Any], repo_reports: Dict[str, Dict[str, Any]]
) -> Dict[str, Any]:
    non_kb_tickets: Set[str] = {
        str(t).upper() for t in (state.get("nonKbTickets") or []) if t
    }
    non_docs_uf_commits: List[Dict[str, Any]] = []
    user_facing_repos: List[str] = []
    required_tickets: Set[str] = set()

    for repo_name, rep in repo_reports.items():
        if repo_name == "BandMath-Docs":
            continue
        uf = rep.get("userFacingCommits", [])
        if uf:
            user_facing_repos.append(repo_name)
            for c in uf:
                non_docs_uf_commits.append({"repo": repo_name, **c})
                required_tickets.update(c["tickets"])

    docs_rep = repo_reports.get("BandMath-Docs", {})
    docs_uf_commits = docs_rep.get("userFacingCommits", [])
    docs_tickets: Set[str] = set()
    for c in docs_uf_commits:
        docs_tickets.update(c["tickets"])

    effective_required = required_tickets - non_kb_tickets
    uncovered_tickets = sorted(effective_required - docs_tickets)
    remaining_non_docs_uf = [
        c
        for c in non_docs_uf_commits
        if not (c["tickets"] and set(c["tickets"]).issubset(non_kb_tickets))
    ]

    if not remaining_non_docs_uf:
        status = "CLEAN"
        already_done = True
    else:
        synced_shas = state.get("syncedShas", {})
        all_heads_synced = bool(synced_shas) and all(
            synced_shas.get(r) == repo_reports[r].get("headSha")
            for r in user_facing_repos
            if "headSha" in repo_reports.get(r, {})
        )
        latest_docs_ts = max(
            (c["timestamp"] for c in docs_uf_commits), default=-1
        )
        latest_non_docs_ts = max(
            (c["timestamp"] for c in remaining_non_docs_uf), default=0
        )
        unticketed_newer = any(
            not c["tickets"] and c["timestamp"] > latest_docs_ts
            for c in remaining_non_docs_uf
        )
        tickets_covered = (
            not effective_required or effective_required.issubset(docs_tickets)
        ) and not unticketed_newer
        if all_heads_synced or (
            docs_uf_commits and latest_docs_ts >= latest_non_docs_ts and tickets_covered
        ):
            status = "ALREADY_SYNCED"
            already_done = True
        else:
            status = "DRIFT_DETECTED"
            already_done = False

    return {
        "status": status,
        "alreadyDone": already_done,
        "userFacingRepos": sorted(user_facing_repos),
        "nonDocsUserFacingCommitCount": len(remaining_non_docs_uf),
        "requiredTickets": sorted(effective_required),
        "docsCoveredTickets": sorted(docs_tickets),
        "uncoveredTickets": uncovered_tickets,
    }


def compute_currency_payload(
    state: Dict[str, Any],
    locale_report: Dict[str, Any],
    drift_report: Dict[str, Any],
    coverage_report: Dict[str, Any],
    repo_reports: Dict[str, Dict[str, Any]],
) -> Dict[str, Any]:
    total_guides = int(locale_report.get("totalEn", 0))
    flagged = state.get("flaggedGuides", []) or []

    severity_rank = {
        "GREEN": 0,
        "STALE_SCREENSHOT": 1,
        "STALE_COPY": 2,
        "MISSING": 3,
    }
    counts = {
        "GREEN": 0,
        "STALE_SCREENSHOT": 0,
        "STALE_COPY": 0,
        "MISSING": 0,
    }

    flagged_non_green = 0
    for item in flagged:
        en_s = str(item.get("enStatus", "GREEN")).upper()
        fr_s = str(item.get("frStatus", "GREEN")).upper()
        worst = en_s if severity_rank.get(en_s, 0) >= severity_rank.get(fr_s, 0) else fr_s
        if worst not in counts:
            worst = "STALE_COPY"
        if worst != "GREEN":
            counts[worst] += 1
            flagged_non_green += 1

    counts["GREEN"] = max(0, total_guides - flagged_non_green)
    currency_score_pct = (
        round((counts["GREEN"] / total_guides) * 100.0, 1) if total_guides else 0.0
    )

    repos_summary: Dict[str, Any] = {}
    for repo_name, rep in repo_reports.items():
        if "error" in rep:
            repos_summary[repo_name] = {"error": rep["error"]}
        else:
            repos_summary[repo_name] = {
                "watermarkSha": rep["watermarkSha"],
                "headSha": rep["headSha"],
                "totalCommits": rep["totalCommits"],
                "userFacingCommits": rep["userFacingCommitCount"],
            }

    return {
        "schemaVersion": 1,
        "generatedAt": datetime.datetime.now(datetime.timezone.utc).strftime(
            "%Y-%m-%dT%H:%M:%SZ"
        ),
        "ticket": state.get("ticket", ""),
        "lastAuditedDate": state.get("lastVerifiedAt", ""),
        "totalGuides": total_guides,
        "currencyScorePct": currency_score_pct,
        "counts": counts,
        "localeParity": locale_report.get("locales", {}),
        "staleScreenshots": state.get("staleScreenshots", []),
        "requestedNewShots": state.get("requestedNewShots", []),
        "flaggedGuides": flagged,
        "drift": {
            "status": drift_report["status"],
            "alreadyDone": drift_report["alreadyDone"],
            "primaryLocaleParityOk": locale_report.get("primaryLocaleParityOk", False),
            "regressionCoverageOk": coverage_report["regressionCoverageOk"],
            "uncoveredTickets": drift_report["uncoveredTickets"],
            "userFacingRepos": drift_report["userFacingRepos"],
            "missingTestCommits": [
                {
                    "repo": m["repo"],
                    "sha": m["sha"],
                    "subject": m["subject"],
                }
                for m in coverage_report["missingTestCommits"]
            ],
            "repos": repos_summary,
        },
    }


def advance_state_watermark(
    state_file: Path,
    state: Dict[str, Any],
    repo_reports: Dict[str, Dict[str, Any]],
) -> None:
    new_watermarks = dict(state.get("repoWatermark", {}))
    for repo_name, rep in repo_reports.items():
        if "headSha" in rep:
            new_watermarks[repo_name] = rep["headSha"]
    state["repoWatermark"] = new_watermarks
    state["lastVerifiedAt"] = datetime.date.today().isoformat()
    state_file.write_text(json.dumps(state, indent=2) + "\n", encoding="utf-8")


def format_human_report(
    payload: Dict[str, Any],
    repo_reports: Dict[str, Dict[str, Any]],
    watermark_advanced: bool,
) -> str:
    lines: List[str] = []
    drift = payload["drift"]
    counts = payload["counts"]
    lines.append(
        f"[kb_drift_check] Status: {drift['status']} | "
        f"Currency: {payload['currencyScorePct']}% GREEN "
        f"({counts['GREEN']}/{payload['totalGuides']} GREEN, "
        f"{counts['STALE_SCREENSHOT']} STALE_SCREENSHOT, "
        f"{counts['STALE_COPY']} STALE_COPY, "
        f"{counts['MISSING']} MISSING) | "
        f"Last Audited: {payload['lastAuditedDate']}"
    )
    if watermark_advanced:
        lines.append("[kb_drift_check] Watermark advanced (0 LLM tokens).")

    lines.append("Repos (watermark..HEAD):")
    for repo_name, rep in repo_reports.items():
        if "error" in rep:
            lines.append(f"  - {repo_name}: ERROR ({rep['error']})")
            continue
        lines.append(
            f"  - {repo_name}: {rep['watermarkSha']}..{rep['headSha']} "
            f"({rep['totalCommits']} commits, {rep['userFacingCommitCount']} user-facing)"
        )
        for c in rep["userFacingCommits"][:6]:
            lines.append(f"      * {c['sha']} {c['subject']}")

    lines.append("Locale Parity:")
    for loc, info in payload["localeParity"].items():
        tag = "primary" if info["isPrimary"] else "secondary"
        missing_note = (
            f" missing={info['missing']}" if info["missing"] else ""
        )
        lines.append(
            f"  - {loc} ({tag}): {info['count']}/{info['total']} ({info['pct']}%){missing_note}"
        )

    if drift["uncoveredTickets"]:
        lines.append(
            f"Uncovered Tickets: {', '.join(drift['uncoveredTickets'])}"
        )

    if drift["missingTestCommits"]:
        lines.append("Regression Test Coverage Gaps (Rule 3):")
        for m in drift["missingTestCommits"]:
            lines.append(f"  - {m['repo']} {m['sha']}: {m['subject']}")
    else:
        lines.append("Regression Test Coverage: OK (all behavioral feat/fix commits covered or exempt)")

    return "\n".join(lines)


def run_check(args: argparse.Namespace) -> Tuple[int, Dict[str, Any]]:
    state_file = Path(args.state_file)
    bandmath_root = Path(args.bandmath_root)
    docs_root = Path(args.docs_root)

    if not state_file.is_file():
        raise FileNotFoundError(f"State file not found: {state_file}")

    state = json.loads(state_file.read_text(encoding="utf-8"))
    watermarks: Dict[str, str] = state.get("repoWatermark", {})

    repo_reports: Dict[str, Dict[str, Any]] = {}
    for repo_name, wm_sha in watermarks.items():
        repo_dir = docs_root if repo_name == "BandMath-Docs" else (bandmath_root / repo_name)
        repo_reports[repo_name] = parse_git_log(
            repo_dir, repo_name, wm_sha, args.ref
        )

    locale_report = scan_locale_parity(docs_root, strict_all=args.strict_all_locales)
    drift_report = evaluate_drift(state, repo_reports)
    coverage_report = evaluate_regression_coverage(repo_reports)

    watermark_advanced = False
    should_advance = args.advance_watermark or (
        args.advance_if_synced
        and drift_report["alreadyDone"]
        and locale_report.get("localeParityOk", False)
    )
    if should_advance:
        advance_state_watermark(state_file, state, repo_reports)
        watermark_advanced = True

    payload = compute_currency_payload(
        state, locale_report, drift_report, coverage_report, repo_reports
    )
    payload["watermarkAdvanced"] = watermark_advanced

    if args.write_currency_json:
        out_path = Path(args.currency_json_out)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")

    if args.json:
        print(json.dumps(payload, indent=2))
    else:
        print(format_human_report(payload, repo_reports, watermark_advanced))

    if args.no_fail:
        return 0, payload

    has_repo_error = any("error" in r for r in repo_reports.values())
    if has_repo_error:
        return 1, payload
    if not drift_report["alreadyDone"] or not locale_report.get("localeParityOk", False):
        return 2, payload
    if not coverage_report["regressionCoverageOk"]:
        return 3, payload
    return 0, payload


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description="BandMath KB main-push drift tripwire, locale parity, and regression coverage check."
    )
    parser.add_argument(
        "--state-file",
        default=str(DEFAULT_STATE_FILE),
        help="Path to canonical kb_sync_state.json",
    )
    parser.add_argument(
        "--bandmath-root",
        default=str(DEFAULT_BANDMATH_ROOT),
        help="Path to BandMath parent directory containing sibling repos",
    )
    parser.add_argument(
        "--docs-root",
        default=str(DEFAULT_DOCS_ROOT),
        help="Path to BandMath-Docs repository",
    )
    parser.add_argument(
        "--ref",
        default="HEAD",
        help="Target git ref to compare against watermark (default: HEAD)",
    )
    parser.add_argument(
        "--json",
        action="store_true",
        help="Print structured JSON report to stdout",
    )
    parser.add_argument(
        "--advance-if-synced",
        action="store_true",
        help="Advance repoWatermark to current HEADs when CLEAN or ALREADY_SYNCED (0 LLM tokens)",
    )
    parser.add_argument(
        "--advance-watermark",
        action="store_true",
        help="Unconditionally advance repoWatermark to current HEADs",
    )
    parser.add_argument(
        "--write-currency-json",
        action="store_true",
        help="Write Mission Control KB currency JSON to --currency-json-out",
    )
    parser.add_argument(
        "--currency-json-out",
        default=str(DEFAULT_CURRENCY_JSON_OUT),
        help="Output path for Mission Control KB currency JSON",
    )
    parser.add_argument(
        "--strict-all-locales",
        action="store_true",
        help="Fail parity check if secondary locales (es/de/pl) are missing docs",
    )
    parser.add_argument(
        "--no-fail",
        action="store_true",
        help="Always exit 0 (useful for telemetry exporters)",
    )
    return parser


def main(argv: Optional[List[str]] = None) -> int:
    parser = build_parser()
    args = parser.parse_args(argv)
    try:
        rc, _ = run_check(args)
        return rc
    except Exception as exc:
        print(f"[kb_drift_check] ERROR: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
