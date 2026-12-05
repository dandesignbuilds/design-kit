#!/usr/bin/env node
// Tier 0 check for rules S1 and T1: raw values in components.
// Flags a color, text size, radius, shadow or z-index written directly in a
// component instead of coming from a token. General: no project names inside.
//
//   node check-raw-values.mjs [--src src] [--tokens a.css,b.css] [--spacing]
//                             [--json] [--ext css,tsx,...]
//
// --src      folder to scan (default: src)
// --tokens   files that DEFINE the values (skipped). Lines that declare a custom
//            property (`--name: value`) are skipped in every file.
// --spacing  also flag raw px in padding, margin and gap (noisy; off by default)
// --ext      extensions to scan (default css,scss,tsx,jsx,ts,js,html,vue,svelte)
// Exit 0 = nothing found. Exit 1 = findings. Exit 2 = bad arguments.
//
// A line can opt out with `/* raw-ok: reason */` or `// raw-ok: reason`.
// It is a script check, not a judge: it finds literals, not misuse of a token.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  console.log(
    "check-raw-values: raw colors, text sizes, radii, shadows and z-indexes outside tokens.\n" +
      "  --src <dir> (default src)   --tokens <a,b>   --spacing   --json   --ext css,tsx,...\n" +
      "Scan the product's source, not draft pages. Exit 1 when it finds something.",
  );
  process.exit(0);
}
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i === -1 ? fallback : args[i + 1];
};
const flag = (name) => args.includes(name);

const src = resolve(opt("--src", "src"));
const tokens = new Set(
  (opt("--tokens", "") || "").split(",").filter(Boolean).map((p) => resolve(p)),
);
const exts = new Set((opt("--ext", "css,scss,tsx,jsx,ts,js,html,vue,svelte") || "").split(","));
const spacing = flag("--spacing");
const asJson = flag("--json");

if (!existsSync(src) || !statSync(src).isDirectory()) {
  console.error(`check-raw-values: folder not found: ${src}`);
  process.exit(2);
}

const SKIP_DIRS = new Set(["node_modules", ".next", "dist", "build", ".git", "coverage"]);
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (exts.has(name.split(".").pop()) && !tokens.has(resolve(path))) files.push(path);
  }
})(src);

// Each check: kind, the S1/T1 rule it serves, a pattern run on one line.
const checks = [
  { kind: "color", rule: "S1", re: /(?<![&\w])#[0-9a-fA-F]{3,8}\b/g },
  { kind: "color", rule: "S1", re: /\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb|color)\(\s*[^)]*\)/g, not: /var\(/ },
  { kind: "text size", rule: "T1", re: /\bfont-size\s*:\s*(?!var\(|inherit|unset|initial)[^;}]*\d(?:px|rem|em|pt)\b/g },
  { kind: "text size", rule: "T1", re: /\btext-\[\d+(?:\.\d+)?(?:px|rem|em)\]/g },
  { kind: "text size", rule: "T1", re: /\bfontSize\s*:\s*["']?\d/g },
  { kind: "radius", rule: "S1", re: /\bborder(?:-[a-z]+)*-radius\s*:\s*(?!var\(|inherit|0\b|0;|50%|9999px|999px)[^;}]*\d(?:px|rem|em|%)/g },
  { kind: "radius", rule: "S1", re: /\brounded-\[[^\]]+\]/g },
  { kind: "shadow", rule: "S1", re: /\bbox-shadow\s*:\s*(?!var\(|none|inherit)[^;}]*\d(?:px|rem)/g },
  { kind: "layer", rule: "S1", re: /\bz-index\s*:\s*(?!var\()-?\d+/g },
  { kind: "layer", rule: "S1", re: /\bz-\[\d+\]/g },
];
if (spacing) {
  checks.push(
    { kind: "spacing", rule: "S1", re: /\b(?:padding|margin|gap|row-gap|column-gap)(?:-[a-z]+)?\s*:\s*(?!var\(|0\b|auto)[^;}]*\d(?:px|rem|em)/g },
    { kind: "spacing", rule: "S1", re: /\b(?:p|m|gap)[xytblr]?-\[\d+(?:\.\d+)?(?:px|rem|em)\]/g },
  );
}

const findings = [];
for (const path of files) {
  const rel = relative(process.cwd(), path).replaceAll("\\", "/");
  let inBlockComment = false;
  readFileSync(path, "utf8").split("\n").forEach((line, i) => {
    // Skip comments, custom-property declarations and opted-out lines.
    let text = line;
    if (inBlockComment) {
      const end = text.indexOf("*/");
      if (end === -1) return;
      text = text.slice(end + 2);
      inBlockComment = false;
    }
    if (/raw-ok:/.test(text)) return;
    text = text.replace(/\/\*.*?\*\//g, "");
    if (text.includes("/*")) {
      text = text.slice(0, text.indexOf("/*"));
      inBlockComment = true;
    }
    text = text.replace(/(^|\s)\/\/.*$/, "$1");
    // A custom property declaration defines a value; it is not a use. This also
    // covers one-line blocks like `[data-theme=dark]{--bg:#111;--fg:#eee}`.
    text = text.replace(/--[\w-]+\s*:\s*[^;}]*;?/g, "");
    // A text-size check that uses a var() is fine; drop var(...) and url(...) first.
    const clean = text.replace(/var\([^)]*\)/g, "var()").replace(/url\([^)]*\)/g, "url()");
    for (const c of checks) {
      for (const m of clean.matchAll(c.re)) {
        if (c.not && c.not.test(m[0])) continue;
        findings.push({ file: rel, line: i + 1, kind: c.kind, rule: c.rule, text: m[0].trim().slice(0, 80) });
      }
    }
  });
}

if (asJson) {
  console.log(JSON.stringify({ files: files.length, findings }, null, 2));
} else if (findings.length) {
  for (const f of findings) {
    console.log(`${f.file}:${f.line}  ${f.kind} (${f.rule})  ${f.text}`);
  }
  const kinds = {};
  for (const f of findings) kinds[f.kind] = (kinds[f.kind] || 0) + 1;
  console.log(
    `\n${findings.length} raw value${findings.length === 1 ? "" : "s"} in ${files.length} files: ` +
      Object.entries(kinds).map(([k, n]) => `${k} ${n}`).join(", ") +
      ". Use a token, or add the value to the scale (S1).",
  );
} else {
  console.log(`Raw values: ${files.length} files, none found.`);
}
process.exit(findings.length ? 1 : 0);
