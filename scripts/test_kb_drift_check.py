#!/usr/bin/env python3
"""Unit and integration tests for BandMath-Docs/scripts/kb_drift_check.py (B2-860)."""
from __future__ import annotations

import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

SCRIPTS_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(SCRIPTS_DIR))

import kb_drift_check  # noqa: E402


def git_exec(repo_dir: Path, *args: str) -> str:
    proc = subprocess.run(
        ["git", "-C", str(repo_dir), *args],
        capture_output=True,
        text=True,
        check=True,
    )
    return proc.stdout.strip()


def init_repo(repo_dir: Path, initial_files: dict[str, str]) -> str:
    repo_dir.mkdir(parents=True, exist_ok=True)
    git_exec(repo_dir, "init")
    git_exec(repo_dir, "config", "user.email", "qa@bandmath.test")
    git_exec(repo_dir, "config", "user.name", "BandMath QA")
    for rel, content in initial_files.items():
        fpath = repo_dir / rel
        fpath.parent.mkdir(parents=True, exist_ok=True)
        fpath.write_text(content, encoding="utf-8")
    git_exec(repo_dir, "add", "--all")
    git_exec(repo_dir, "commit", "-m", "chore: initial baseline")
    return git_exec(repo_dir, "rev-parse", "--short", "HEAD")


def commit_files(
    repo_dir: Path, files: dict[str, str], message: str
) -> str:
    for rel, content in files.items():
        fpath = repo_dir / rel
        fpath.parent.mkdir(parents=True, exist_ok=True)
        fpath.write_text(content, encoding="utf-8")
    git_exec(repo_dir, "add", "--all")
    git_exec(repo_dir, "commit", "-m", message)
    return git_exec(repo_dir, "rev-parse", "--short", "HEAD")


class KbDriftCheckTests(unittest.TestCase):
    def _build_fixture(self, tmp: Path) -> tuple[Path, Path, Path]:
        bandmath_root = tmp / "BandMath"
        docs_root = bandmath_root / "BandMath-Docs"

        wm_app = init_repo(
            bandmath_root / "BandMathApp",
            {"lib/pages/home_widget.dart": "// home\n", "README.md": "app\n"},
        )
        wm_backend = init_repo(
            bandmath_root / "BandMath-Backend",
            {"BandMath-Web/src/App.tsx": "// app\n", "README.md": "be\n"},
        )
        wm_checkout = init_repo(
            bandmath_root / "BandMath-WebCheckout",
            {"src/app/page.tsx": "// checkout\n"},
        )
        wm_marketing = init_repo(
            bandmath_root / "BandMath-Marketing",
            {"src/pages/Home.tsx": "// mkt\n"},
        )
        wm_docs = init_repo(
            docs_root,
            {
                "docs/Getting_Started/00_The_Band_Charter.md": "# Charter\n",
                "docs/Features/01_The_Ledger.md": "# Ledger\n",
                "i18n/fr/docusaurus-plugin-content-docs/current/Getting_Started/00_The_Band_Charter.md": "# Charte\n",
                "i18n/fr/docusaurus-plugin-content-docs/current/Features/01_The_Ledger.md": "# Grand Livre\n",
                "i18n/es/docusaurus-plugin-content-docs/current/Features/01_The_Ledger.md": "# Libro\n",
            },
        )

        state_file = docs_root / "scripts" / "kb_sync_state.json"
        state_file.parent.mkdir(parents=True, exist_ok=True)
        state = {
            "schemaVersion": 1,
            "ticket": "B2-859",
            "lastVerifiedAt": "2026-12-16",
            "repoWatermark": {
                "BandMath-Backend": wm_backend,
                "BandMathApp": wm_app,
                "BandMath-Docs": wm_docs,
                "BandMath-Marketing": wm_marketing,
                "BandMath-WebCheckout": wm_checkout,
            },
            "flaggedGuides": [
                {
                    "slug": "Features/01_The_Ledger",
                    "enStatus": "STALE_SCREENSHOT",
                    "frStatus": "GREEN",
                }
            ],
        }
        state_file.write_text(json.dumps(state, indent=2), encoding="utf-8")
        return bandmath_root, docs_root, state_file

    def _run_cli(
        self,
        bandmath_root: Path,
        docs_root: Path,
        state_file: Path,
        extra_args: list[str] | None = None,
    ) -> tuple[int, dict]:
        argv = [
            "--bandmath-root",
            str(bandmath_root),
            "--docs-root",
            str(docs_root),
            "--state-file",
            str(state_file),
            "--json",
        ]
        if extra_args:
            argv.extend(extra_args)
        parser = kb_drift_check.build_parser()
        args = parser.parse_args(argv)
        return kb_drift_check.run_check(args)

    def test_detects_user_facing_drift_across_repos(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            bandmath_root, docs_root, state_file = self._build_fixture(Path(td))
            commit_files(
                bandmath_root / "BandMathApp",
                {
                    "lib/pages/events/event_widget.dart": "// B2-901\n",
                    "test/event_widget_test.dart": "// test\n",
                },
                "feat(events): B2-901 add event schedule export",
            )
            rc, payload = self._run_cli(bandmath_root, docs_root, state_file)
            self.assertEqual(rc, 2)
            self.assertEqual(payload["drift"]["status"], "DRIFT_DETECTED")
            self.assertFalse(payload["drift"]["alreadyDone"])
            self.assertIn("B2-901", payload["drift"]["uncoveredTickets"])
            self.assertTrue(payload["drift"]["regressionCoverageOk"])

    def test_already_done_guard_advances_watermark_with_zero_tokens(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            bandmath_root, docs_root, state_file = self._build_fixture(Path(td))
            new_app_sha = commit_files(
                bandmath_root / "BandMathApp",
                {
                    "lib/pages/events/event_widget.dart": "// B2-901\n",
                    "test/event_widget_test.dart": "// test\n",
                },
                "feat(events): B2-901 add event schedule export",
            )
            new_docs_sha = commit_files(
                docs_root,
                {"docs/Features/01_The_Ledger.md": "# Ledger updated for B2-901\n"},
                "docs(kb): B2-901 document event schedule export",
            )
            rc, payload = self._run_cli(
                bandmath_root,
                docs_root,
                state_file,
                ["--advance-if-synced"],
            )
            self.assertEqual(rc, 0)
            self.assertEqual(payload["drift"]["status"], "ALREADY_SYNCED")
            self.assertTrue(payload["drift"]["alreadyDone"])
            self.assertTrue(payload["watermarkAdvanced"])

            updated_state = json.loads(state_file.read_text(encoding="utf-8"))
            self.assertEqual(updated_state["repoWatermark"]["BandMathApp"], new_app_sha)
            self.assertEqual(updated_state["repoWatermark"]["BandMath-Docs"], new_docs_sha)

    def test_clean_non_user_facing_commits_skip_and_advance(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            bandmath_root, docs_root, state_file = self._build_fixture(Path(td))
            new_app_sha = commit_files(
                bandmath_root / "BandMathApp",
                {"README.md": "updated readme\n"},
                "docs: update readme",
            )
            rc, payload = self._run_cli(
                bandmath_root,
                docs_root,
                state_file,
                ["--advance-if-synced"],
            )
            self.assertEqual(rc, 0)
            self.assertEqual(payload["drift"]["status"], "CLEAN")
            self.assertTrue(payload["watermarkAdvanced"])
            updated_state = json.loads(state_file.read_text(encoding="utf-8"))
            self.assertEqual(updated_state["repoWatermark"]["BandMathApp"], new_app_sha)

    def test_locale_parity_catches_missing_primary_fr_doc(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            bandmath_root, docs_root, state_file = self._build_fixture(Path(td))
            (
                docs_root
                / "i18n"
                / "fr"
                / "docusaurus-plugin-content-docs"
                / "current"
                / "Getting_Started"
                / "00_The_Band_Charter.md"
            ).unlink()
            rc, payload = self._run_cli(bandmath_root, docs_root, state_file)
            self.assertEqual(rc, 2)
            self.assertFalse(payload["drift"]["primaryLocaleParityOk"])
            self.assertEqual(
                payload["localeParity"]["fr"]["missing"],
                ["Getting_Started/00_The_Band_Charter.md"],
            )
            self.assertEqual(
                payload["localeParity"]["es"]["missing"],
                ["Getting_Started/00_The_Band_Charter.md"],
            )

    def test_regression_test_coverage_hook_flags_untested_feat(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            bandmath_root, docs_root, state_file = self._build_fixture(Path(td))
            commit_files(
                bandmath_root / "BandMathApp",
                {"lib/services/payout_calc.dart": "// behavioral change without test\n"},
                "feat(settlement): B2-902 change payout rounding",
            )
            rc, payload = self._run_cli(bandmath_root, docs_root, state_file)
            self.assertEqual(rc, 3)
            self.assertFalse(payload["drift"]["regressionCoverageOk"])
            self.assertEqual(len(payload["drift"]["missingTestCommits"]), 1)
            self.assertEqual(
                payload["drift"]["missingTestCommits"][0]["repo"], "BandMathApp"
            )

    def test_currency_json_generation_counts_and_score(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            tmp = Path(td)
            bandmath_root, docs_root, state_file = self._build_fixture(tmp)
            currency_out = tmp / "kb_currency.json"
            rc, payload = self._run_cli(
                bandmath_root,
                docs_root,
                state_file,
                ["--write-currency-json", "--currency-json-out", str(currency_out)],
            )
            self.assertEqual(rc, 0)
            self.assertTrue(currency_out.is_file())
            written = json.loads(currency_out.read_text(encoding="utf-8"))
            self.assertEqual(written["totalGuides"], 2)
            self.assertEqual(written["counts"]["GREEN"], 1)
            self.assertEqual(written["counts"]["STALE_SCREENSHOT"], 1)
            self.assertEqual(written["currencyScorePct"], 50.0)

    def test_real_workspace_is_clean_and_all_locales_at_parity(self) -> None:
        parser = kb_drift_check.build_parser()
        args = parser.parse_args(["--json", "--strict-all-locales"])
        rc, payload = kb_drift_check.run_check(args)
        self.assertEqual(rc, 0)
        self.assertEqual(payload["drift"]["status"], "CLEAN")
        self.assertTrue(payload["drift"]["primaryLocaleParityOk"])
        self.assertTrue(payload["drift"]["regressionCoverageOk"])
        for loc in ("en", "fr", "es", "de", "pl", "it"):
            self.assertEqual(payload["localeParity"][loc]["count"], 45)
            self.assertEqual(payload["localeParity"][loc]["missing"], [])

    def test_non_kb_tickets_allowlist_unblocks_advance_if_synced(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            bandmath_root, docs_root, state_file = self._build_fixture(Path(td))
            state = json.loads(state_file.read_text(encoding="utf-8"))
            state["nonKbTickets"] = ["B2-991"]
            state_file.write_text(json.dumps(state, indent=2), encoding="utf-8")

            commit_files(
                bandmath_root / "BandMathApp",
                {
                    "lib/pages/closing_widget.dart": "// B2-991 internal refactor\n",
                    "test/pages/closing_widget_test.dart": "// test\n",
                },
                "feat(events): B2-991 internal state refactor",
            )
            rc, payload = self._run_cli(
                bandmath_root, docs_root, state_file, ["--advance-if-synced"]
            )
            self.assertEqual(rc, 0)
            self.assertEqual(payload["drift"]["status"], "CLEAN")
            self.assertEqual(payload["drift"]["uncoveredTickets"], [])
            self.assertTrue(payload["watermarkAdvanced"])

    def test_admin_design_audit_and_marketing_swaps_do_not_trigger_drift(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            bandmath_root, docs_root, state_file = self._build_fixture(Path(td))
            commit_files(
                bandmath_root / "BandMath-Backend",
                {"BandMath-Admin/public/design-audit/shot.png": "png\n"},
                "feat(admin): B2-992 refresh design audit gallery shot",
            )
            commit_files(
                bandmath_root / "BandMath-Marketing",
                {"src/pages/Home.tsx": "// B2-993 hero swap\n"},
                "feat(marketing): B2-993 swap hero carousel slide",
            )
            rc, payload = self._run_cli(bandmath_root, docs_root, state_file)
            self.assertEqual(rc, 0)
            self.assertEqual(payload["drift"]["status"], "CLEAN")
            self.assertEqual(payload["drift"]["uncoveredTickets"], [])

    def test_fix_perf_test_exempt_unless_kb_impact_tagged(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            bandmath_root, docs_root, state_file = self._build_fixture(Path(td))
            commit_files(
                bandmath_root / "BandMathApp",
                {
                    "lib/pages/ledger_widget.dart": "// bugfix\n",
                    "test/pages/ledger_widget_test.dart": "// test\n",
                },
                "fix(ledger): B2-994 guard null currency symbol",
            )
            rc_fix, payload_fix = self._run_cli(bandmath_root, docs_root, state_file)
            self.assertEqual(rc_fix, 0)
            self.assertEqual(payload_fix["drift"]["status"], "CLEAN")

            commit_files(
                bandmath_root / "BandMathApp",
                {
                    "lib/pages/ledger_widget.dart": "// kb-impact fix\n",
                    "test/pages/ledger_widget_test.dart": "// test\n",
                },
                "fix(ledger): B2-995 update cashbox label kb-impact",
            )
            rc_impact, payload_impact = self._run_cli(bandmath_root, docs_root, state_file)
            self.assertEqual(rc_impact, 2)
            self.assertEqual(payload_impact["drift"]["status"], "DRIFT_DETECTED")
            self.assertEqual(payload_impact["drift"]["uncoveredTickets"], ["B2-995"])

    def test_touring_playbooks_are_exempt_from_1_to_1_locale_parity(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            bandmath_root, docs_root, state_file = self._build_fixture(Path(td))
            commit_files(
                docs_root,
                {
                    "docs/Touring_Playbooks/01_sample.md": "# Sample Playbook\n",
                    "i18n/fr/docusaurus-plugin-content-docs/current/Touring_Playbooks/06_modele.md": "# Modele FR\n",
                },
                "docs(playbooks): add locale-native Touring Playbooks",
            )
            parity = kb_drift_check.scan_locale_parity(docs_root, strict_all=False)
            self.assertTrue(parity["primaryLocaleParityOk"])
            self.assertEqual(parity["locales"]["fr"]["missing"], [])
            self.assertEqual(parity["locales"]["fr"]["extra"], [])


if __name__ == "__main__":
    unittest.main()
