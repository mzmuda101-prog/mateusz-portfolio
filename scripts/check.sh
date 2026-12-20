#!/usr/bin/env bash
# Sprawdzenie strony przed publikacją. Port testu HTTP: TEST_PORT (domyślnie 4194).
set -euo pipefail
cd "$(dirname "$0")/.."
PORT="${TEST_PORT:-4194}"

echo "1/4 Składnia JS"
for file in scripts/*.js scripts/*.mjs; do node --check "$file"; done
node --input-type=module -e '
import assert from "node:assert/strict";
import { isTestFile, floorHundred } from "./scripts/sync-metrics.mjs";
assert(isTestFile("scripts/a-playwright.js") && isTestFile("test/e2e/x.js") && isTestFile("test/y.mjs"));
assert(!isTestFile("test/fixtures/z.js") && !isTestFile("scripts/build.mjs") && !isTestFile("vendor/test.js"));
assert.equal(floorHundred(799), "700+"); assert.equal(floorHundred(800), "800+");
'

echo "2/4 Pozostałości po starej wersji"
if grep -niE 'cursor-hint|lenis|color-?thief|firebase|api\.github\.com|raw\.githubusercontent|google\.com/s2' index.html styles.css scripts/*.js; then
  echo "BŁĄD: znaleziono usunięte elementy (wyżej)"; exit 1
fi

echo "3/4 Tłumaczenia, pliki, wersje ?v=, obrazek podglądu linku"
paths="$(mktemp)"
trap 'rm -f "$paths"' EXIT
node - >"$paths" <<'JS'
const fs = require("node:fs");
const errors = [];
const html = fs.readFileSync("index.html", "utf8");
const css = fs.readFileSync("styles.css", "utf8");
const script = fs.readFileSync("scripts/script.js", "utf8");
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&amp;/g, "&");

globalThis.window = {};
require(process.cwd() + "/scripts/translations.js");
const { pl, en } = window.PortfolioTranslations;
for (const key of new Set([...Object.keys(pl), ...Object.keys(en)])) {
  if (!pl[key]?.trim() || !en[key]?.trim()) errors.push(`brak pary PL/EN: ${key}`);
  if (!html.includes(`"${key}"`) && !script.includes(`"${key}"`)) errors.push(`nieużywany tekst: ${key}`);
}

// Polski tekst w HTML musi być taki sam jak w translations.js.
const same = (key, value) => {
  if (!(key in pl)) errors.push(`HTML używa nieznanego klucza: ${key}`);
  else if (decode(value) !== pl[key]) errors.push(`HTML różni się od translations.js: ${key}`);
};
let checked = 0;
for (const [, key, text] of html.matchAll(/data-i18n="([^"]+)"[^>]*>([^<]*)</g)) { same(key, text); checked++; }
for (const [tag] of html.matchAll(/<[a-z][^>]*data-i18n-[^>]*>/g)) {
  for (const [, attr, key] of tag.matchAll(/data-i18n-([a-z-]+)="([^"]+)"/g)) {
    same(key, tag.match(new RegExp(`\\s${attr}="([^"]*)"`))?.[1] ?? "");
    checked++;
  }
}
if (checked < 50) errors.push(`porównano tylko ${checked} tekstów, sprawdź wzorce w check.sh`);

const files = new Set();
for (const [, path] of (html + css + script).matchAll(/\.\/((?:assets|scripts)\/[\w./-]+|styles\.css)/g)) files.add(path);
for (const [, path] of html.matchAll(/vercel\.app\/(assets\/[\w./-]+)/g)) files.add(path);
for (const file of files) if (!fs.existsSync(file)) errors.push(`brak pliku: ${file}`);
for (const file of fs.readdirSync("assets/opt")) {
  if (!files.has(`assets/opt/${file}`)) errors.push(`nieużywany obraz: assets/opt/${file}`);
}

const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]).concat("top"));
for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) if (!ids.has(id)) errors.push(`link do nieistniejącej sekcji: #${id}`);

const versions = new Set([...html.matchAll(/\?v=([\w-]+)/g)].map((m) => m[1]));
if (versions.size !== 1) errors.push(`różne wersje ?v=: ${[...versions].join(", ")}`);
for (const [tag] of html.matchAll(/(?:src|href)="\.\/(?:scripts\/|styles)[^"]*"/g)) {
  if (!tag.includes("?v=")) errors.push(`brak ?v=: ${tag}`);
}
JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);

// Wymiary JPEG siedzą w segmencie SOF (FFC0-FFC2).
const og = fs.existsSync("assets/opt/og-image.jpg") ? fs.readFileSync("assets/opt/og-image.jpg") : Buffer.alloc(0);
let size = "?";
for (let at = 2; at + 9 < og.length; at += 2 + og.readUInt16BE(at + 2)) {
  if (og[at + 1] >= 0xc0 && og[at + 1] <= 0xc2) { size = `${og.readUInt16BE(at + 7)}x${og.readUInt16BE(at + 5)}`; break; }
}
if (size !== "1200x630") errors.push(`og-image.jpg ma ${size}, powinno być 1200x630`);

if (errors.length) { console.error(errors.map((e) => `BŁĄD: ${e}`).join("\n")); process.exit(1); }
console.error(`    ${Object.keys(pl).length} par tekstów, ${files.size} plików`);
console.log([...files].join("\n"));
JS

echo "4/4 Test HTTP na porcie $PORT"
if curl -s -o /dev/null "http://127.0.0.1:$PORT/"; then
  echo "BŁĄD: port $PORT jest zajęty, podaj inny: TEST_PORT=4200 scripts/check.sh"; exit 1
fi
python3 -m http.server "$PORT" --bind 127.0.0.1 >/dev/null 2>&1 &
server=$!
trap 'kill "$server" 2>/dev/null; wait "$server" 2>/dev/null || true; rm -f "$paths"' EXIT
for _ in $(seq 50); do
  kill -0 "$server" 2>/dev/null || { echo "BŁĄD: serwer nie wstał na porcie $PORT"; exit 1; }
  curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break
  sleep 0.1
done
curl -fsS "http://127.0.0.1:$PORT/" | cmp - index.html
while read -r path; do
  curl -fsS -o /dev/null "http://127.0.0.1:$PORT/$path" || { echo "BŁĄD: $path"; exit 1; }
done <"$paths"

echo "OK: wszystkie sprawdzenia przeszły"
