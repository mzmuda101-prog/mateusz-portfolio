// Pobiera wersje 3 aplikacji i liczbę testów z publicznych repozytoriów (main)
// i wpisuje je w index.html (kotwice data-sync). Użycie: node scripts/sync-metrics.mjs [--dry-run]
// Przy jakimkolwiek błędzie kończy się kodem 1 i nie zapisuje żadnego pliku.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const OWNER = "mzmuda101-prog";
const VERSION_RE = /^v\d+\.\d{2}\.\d{2}$/;
const APPS = {
  "smart-kalkulator-pwa": { file: "version.js", re: /APP_VERSION\s*=\s*'(v[^']+)'/ },
  "documents-workbench-pwa": { file: "sw.js", re: /CACHE_VERSION\s*=\s*"(v[^"]+)"/ },
  "sheet-workbench-pwa": { file: "sw.js", re: /CACHE_VERSION\s*=\s*"(v[^"]+)"/ },
};
const SKIP_DIR = /(^|\/)(vendor|node_modules|fixtures|assets|docs|rust|\.claude|\.github)\//;
const SCRIPT_EXT = /\.(js|mjs|cjs|py|sh)$/;
const TEST_DIR = /(^|\/)(test|tests|e2e)\//;
const TEST_NAME = /(test|playwright|oracle|suite|smoke|e2e|spec)/i;

// Plik testowy = skrypt (js/mjs/cjs/py/sh) w katalogu test/tests/e2e albo z nazwą zawierającą test, playwright, oracle itp.
export const isTestFile = (path) =>
  SCRIPT_EXT.test(path) && !SKIP_DIR.test(path) && (TEST_DIR.test(path) || TEST_NAME.test(path.split("/").pop()));
export const floorHundred = (n) => `${Math.floor(n / 100) * 100}+`;

async function get(url, json) {
  const headers = { "User-Agent": "portfolio-sync-metrics" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return json ? res.json() : res.text();
}

async function collect() {
  const versions = {};
  let tests = 0;
  for (const [repo, { file, re }] of Object.entries(APPS)) {
    const source = await get(`https://raw.githubusercontent.com/${OWNER}/${repo}/main/${file}`);
    const version = source.match(re)?.[1];
    if (!version || !VERSION_RE.test(version)) throw new Error(`${repo}: nie znaleziono poprawnej wersji w ${file}`);
    versions[repo] = version;
    const tree = await get(`https://api.github.com/repos/${OWNER}/${repo}/git/trees/main?recursive=1`, true);
    if (tree.truncated || !Array.isArray(tree.tree)) throw new Error(`${repo}: niepełna lista plików`);
    tests += tree.tree.filter((e) => e.type === "blob" && isTestFile(e.path)).length;
  }
  if (!(tests >= 100)) throw new Error(`podejrzanie mało testów: ${tests}`);
  return { versions, tests };
}

// Podmienia treść elementu z data-sync="key"; błąd, gdy kotwicy nie ma dokładnie raz.
function setAnchor(html, key, value) {
  const re = new RegExp(`(<[a-z]+[^>]*data-sync="${key}"[^>]*>)[^<]*(</)`, "g");
  if ((html.match(re) ?? []).length !== 1) throw new Error(`index.html: kotwica data-sync="${key}" nie występuje dokładnie raz`);
  return html.replace(re, `$1${value}$2`);
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const { versions, tests } = await collect();
  const label = floorHundred(tests);
  let html = readFileSync("index.html", "utf8");
  const before = html;
  for (const [repo, v] of Object.entries(versions)) html = setAnchor(html, `version:${repo}`, v);
  html = setAnchor(html, "tests", label);
  for (const [repo, v] of Object.entries(versions)) console.log(`${repo}: ${v}`);
  console.log(`pliki testowe: ${tests} -> ${label}`);
  const changed = html !== before;
  console.log(changed ? "index.html: BYŁYBY zmiany" : "index.html: bez zmian");
  if (changed && !dryRun) writeFileSync("index.html", html);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((e) => { console.error(`BŁĄD: ${e.message}`); process.exit(1); });
}
