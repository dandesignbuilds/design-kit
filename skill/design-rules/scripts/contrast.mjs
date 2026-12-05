#!/usr/bin/env node
// Contrast ratio of colour pairs (WCAG 2), for rule E4 and T2.
//
//   node contrast.mjs "#1a1a1a" "#ffffff"           one pair
//   node contrast.mjs --pairs pairs.json            many pairs
//
// pairs.json: [{"name":"text on surface","fg":"#111","bg":"#fff","min":4.5}, ...]
// `min` defaults to 4.5 (3 for large text or UI parts: pass 3). Colors are hex
// (#rgb, #rrggbb) or rgb(r,g,b). Exit 1 when any pair is below its minimum.
// Pairs are written out by the person or agent from the project's role tokens, one
// per light and dark theme; the script does not read CSS.
import { readFileSync } from "node:fs";

function parse(c) {
  c = String(c).trim();
  let m = c.match(/^#([0-9a-f]{3})$/i);
  if (m) return [...m[1]].map((h) => parseInt(h + h, 16));
  m = c.match(/^#([0-9a-f]{6})$/i);
  if (m) return [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16));
  m = c.match(/^rgb\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)\s*\)$/i);
  if (m) return [+m[1], +m[2], +m[3]];
  throw new Error(`cannot read color: ${c}`);
}
const lum = (rgb) => {
  const [r, g, b] = rgb.map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(parse(a)), lum(parse(b))].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const args = process.argv.slice(2);
let pairs;
try {
  if (args[0] === "--pairs") pairs = JSON.parse(readFileSync(args[1], "utf8"));
  else if (args.length >= 2 && !args[0].startsWith("-")) pairs = [{ name: "pair", fg: args[0], bg: args[1], min: Number(args[2] ?? 4.5) }];
  else throw new Error("usage: contrast.mjs <fg> <bg> [min]  |  contrast.mjs --pairs file.json");
} catch (e) {
  console.error(e.message);
  process.exit(2);
}

let bad = 0;
for (const p of pairs) {
  const r = ratio(p.fg, p.bg);
  const min = p.min ?? 4.5;
  const ok = r >= min;
  if (!ok) bad++;
  console.log(`${ok ? "pass" : "FAIL"}  ${r.toFixed(2)} (min ${min})  ${p.name ?? ""}  ${p.fg} on ${p.bg}`);
}
process.exit(bad ? 1 : 0);
