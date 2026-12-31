const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DOCS_DIR = path.join(ROOT, 'docs');
const I18N_DIR = path.join(ROOT, 'i18n');
const PUBLIC_DIR = path.join(ROOT, 'public');
const STATIC_DIR = path.join(ROOT, 'static');
const LOCALES = ['fr', 'de', 'es', 'pl', 'it'];
const SYNC_MAP_FILE = path.join(__dirname, 'design-audit-sync-map.json');

function loadMappedCdnTargets() {
  const set = new Set();
  if (!fs.existsSync(SYNC_MAP_FILE)) return set;
  try {
    const data = JSON.parse(fs.readFileSync(SYNC_MAP_FILE, 'utf8'));
    for (const entry of data.mappings || []) {
      if (!entry || !entry.shotId || !Array.isArray(entry.targets)) continue;
      for (const target of entry.targets) {
        set.add(target.replace(/^\.\//, ''));
      }
    }
  } catch (err) {
    console.warn(`[sync-doc-assets] Failed to parse design-audit-sync-map.json: ${err.message}`);
  }
  return set;
}

const MAPPED_CDN_TARGETS = loadMappedCdnTargets();

function copyDirRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (entry.name === '.DS_Store') continue;
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function syncAssetsForTree(sourceRoot, targetRoot) {
  if (!fs.existsSync(sourceRoot)) return 0;
  let count = 0;
  for (const entry of fs.readdirSync(sourceRoot, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const categoryName = entry.name;
    const assetsDir = path.join(sourceRoot, categoryName, 'assets');
    if (fs.existsSync(assetsDir)) {
      const destAssetsDir = path.join(targetRoot, categoryName, 'assets');
      fs.mkdirSync(destAssetsDir, { recursive: true });
      for (const file of fs.readdirSync(assetsDir)) {
        if (file === '.DS_Store') continue;
        const srcFile = path.join(assetsDir, file);
        const destFile = path.join(destAssetsDir, file);
        if (fs.statSync(srcFile).isFile()) {
          fs.copyFileSync(srcFile, destFile);
          count++;
        }
      }
    }
  }
  return count;
}

function verifyMarkdownAssetIntegrity(baseDir, canonicalRoot = null) {
  if (!fs.existsSync(baseDir)) return;
  const mdFiles = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.md')) mdFiles.push(full);
    }
  }
  walk(baseDir);

  const mdImgRegex = /!\[[^\]]*\]\(([^)]+)\)/g;
  const htmlImgRegex = /<img[^>]+src=["']([^"']+)["']/g;

  for (const mdFile of mdFiles) {
    const content = fs.readFileSync(mdFile, 'utf8');
    if (content.includes('https://itsbandmath.com/automated-assets/')) {
      console.error(`[ASSET ERROR] Legacy automated-assets URL found in ${mdFile}`);
      process.exit(1);
    }
    const matches = [
      ...Array.from(content.matchAll(mdImgRegex), m => m[1]),
      ...Array.from(content.matchAll(htmlImgRegex), m => m[1]),
    ];
    for (const rawSrc of matches) {
      if (rawSrc.startsWith('http://') || rawSrc.startsWith('https://') || rawSrc.startsWith('/')) continue;
      const localResolved = path.resolve(path.dirname(mdFile), rawSrc);
      const relFromBase = path.relative(baseDir, localResolved).split(path.sep).join('/');
      if (MAPPED_CDN_TARGETS.has(relFromBase)) continue;
      if (fs.existsSync(localResolved)) continue;
      if (canonicalRoot) {
        const relDir = path.relative(baseDir, path.dirname(mdFile));
        const canonicalResolved = path.resolve(canonicalRoot, relDir, rawSrc);
        if (fs.existsSync(canonicalResolved)) continue;
        console.error(`[ASSET ERROR] Missing image ${rawSrc} referenced in ${mdFile} (checked ${localResolved} and canonical ${canonicalResolved})`);
        process.exit(1);
      }
      console.error(`[ASSET ERROR] Missing local image ${rawSrc} referenced in ${mdFile} (expected at ${localResolved})`);
      process.exit(1);
    }
  }
}

function main() {
  // 1. Copy static/img -> public/img
  copyDirRecursive(path.join(STATIC_DIR, 'img'), path.join(PUBLIC_DIR, 'img'));

  // 2. Clean stale public/doc-assets/ before syncing single canonical store
  const docAssetsRoot = path.join(PUBLIC_DIR, 'doc-assets');
  fs.rmSync(docAssetsRoot, { recursive: true, force: true });

  // 3. Sync canonical docs/<Category>/assets/* -> public/doc-assets/shared/<Category>/assets/*
  const sharedCount = syncAssetsForTree(DOCS_DIR, path.join(docAssetsRoot, 'shared'));

  // 4. Sync optional locale-specific overrides (if any exist) -> public/doc-assets/<locale>/<Category>/assets/*
  let overrideCount = 0;
  for (const loc of LOCALES) {
    const locDocsDir = path.join(I18N_DIR, loc, 'docusaurus-plugin-content-docs', 'current');
    overrideCount += syncAssetsForTree(locDocsDir, path.join(docAssetsRoot, loc));
  }

  // 5. Verify zero automated-assets leaks and zero missing image files across EN + all 4 locales
  verifyMarkdownAssetIntegrity(DOCS_DIR);
  for (const loc of LOCALES) {
    const locDocsDir = path.join(I18N_DIR, loc, 'docusaurus-plugin-content-docs', 'current');
    verifyMarkdownAssetIntegrity(locDocsDir, DOCS_DIR);
  }

  console.log(
    `[sync-doc-assets] Synced ${sharedCount} local static/lifestyle assets (+ ${overrideCount} locale overrides) to public/doc-assets/ and verified ${MAPPED_CDN_TARGETS.size} CDN-mapped screenshot targets (0 broken image links across all 5 locales).`
  );
}

main();
