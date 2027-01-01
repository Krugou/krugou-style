import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import test from 'node:test';

const require = createRequire(import.meta.url);
const root = path.resolve(import.meta.dirname, '..');
const read = (f) => readFileSync(path.join(root, f), 'utf8');
const vars = (s) => Object.fromEntries([...s.matchAll(/(--kg-[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]]));

const css = read('tokens.css');
const block = (re) => vars(css.match(re)[1]);
const scale = block(/^:root \{([^}]*)\}/m);
const themes = {
  dark: block(/\[data-theme='dark'\] \{([^}]*)\}/),
  light: block(/^\[data-theme='light'\] \{([^}]*)\}/m),
  auto: block(/\[data-theme='auto'\] \{([^}]*)\}/),
};

const hex = (theme, name) => {
  let v = themes[theme][`--kg-${name}`];
  while (v.startsWith('var(')) v = scale[v.slice(4, -1)];
  assert.match(v, /^#[0-9a-f]{6}$/);
  return v;
};
const lum = (h) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

test('auto and light themes are identical', () => assert.deepEqual(themes.auto, themes.light));
test('dark and light define the same roles', () =>
  assert.deepEqual(Object.keys(themes.dark), Object.keys(themes.light)));

for (const theme of ['dark', 'light']) {
  test(`${theme} theme meets WCAG AA`, () => {
    const check = (fg, bg, min) => {
      const c = contrast(hex(theme, fg), hex(theme, bg));
      assert.ok(c >= min, `${theme}: ${fg} on ${bg} is ${c.toFixed(2)}, needs ${min}`);
    };
    for (const bg of ['canvas', 'surface', 'raised']) {
      for (const fg of ['fg', 'muted', 'accent', 'success', 'warning', 'danger']) check(fg, bg, 4.5);
      for (const fg of ['line-strong', 'ring']) check(fg, bg, 3);
    }
    check('on-primary', 'primary', 4.5);
    check('on-primary', 'primary-hover', 4.5);
  });
}

test('every font file exists', () => {
  const files = [...read('fonts.css').matchAll(/url\(['"]?(\.\/[^)'"]+)/g)].map((m) => m[1]);
  assert.equal(files.length, 6);
  for (const f of files) assert.ok(existsSync(path.join(root, f)), f);
});

test('Tailwind v4 and v3 expose every role and shade', async () => {
  const { colors } = require('../tailwind-preset.cjs').theme.extend;
  const names = Object.entries(colors).flatMap(([k, v]) =>
    typeof v === 'string' ? [k] : Object.keys(v).map((s) => `${k}-${s}`));
  const v4 = [...read('tailwind.css').matchAll(/--color-([\w-]+):/g)].map((m) => m[1]);
  assert.deepEqual(v4.sort(), names.sort());
  const known = { ...scale, ...themes.dark };
  for (const [, v] of read('tailwind.css').matchAll(/var\((--kg-[\w-]+)\)/g)) assert.ok(known[v], v);
  for (const r of Object.keys(themes.dark).filter((k) => !k.includes('tile'))) assert.ok(names.includes(r.slice(5)), r);
});

const html = '<div class="bg-canvas text-krugou-300 bg-primary/50 border-line font-sans"></div>';

test('builds with Tailwind v4', () => {
  const dir = mkdtempSync(path.join(root, 'test', 'tmp-'));
  try {
    writeFileSync(path.join(dir, 'in.css'), "@import 'tailwindcss' source(none);\n@import 'krugou-style/tailwind.css';\n@source './x.html';");
    writeFileSync(path.join(dir, 'x.html'), html);
    const cli = path.join(path.dirname(require.resolve('@tailwindcss/cli/package.json')), 'dist/index.mjs');
    execFileSync(process.execPath, [cli, '-i', 'in.css', '-o', 'out.css'], { cwd: dir, stdio: 'pipe' });
    const out = readFileSync(path.join(dir, 'out.css'), 'utf8');
    assert.match(out, /\.bg-canvas\s*\{\s*background-color: var\(--kg-canvas\)/);
    assert.match(out, /\.bg-primary\\\/50/);
    assert.match(out, /\.text-krugou-300/);
    assert.match(out, /--kg-canvas:/);
    assert.match(out, /@font-face/);
    // The CLI leaves font URLs alone, so they must work once fonts/ is copied beside the output.
    const urls = [...out.matchAll(/url\(['"]?([^)'"]+\.woff2)/g)].map((m) => m[1]);
    assert.equal(urls.length, 6);
    for (const u of urls) assert.ok(u.startsWith('./fonts/') && existsSync(path.join(root, u)), u);
  } finally {
    rmSync(dir, { recursive: true });
  }
});

test('Vite bundles the fonts', async () => {
  const dir = mkdtempSync(path.join(root, 'test', 'tmp-'));
  try {
    writeFileSync(path.join(dir, 'index.html'), '<link rel="stylesheet" href="./in.css">' + html);
    writeFileSync(path.join(dir, 'in.css'), "@import 'tailwindcss';\n@import 'krugou-style/tailwind.css';");
    const { build } = await import('vite');
    const { default: tailwind } = await import('@tailwindcss/vite');
    const { output } = await build({ root: dir, configFile: false, logLevel: 'error', plugins: [tailwind()], build: { write: false } });
    assert.equal(output.filter((f) => f.fileName.endsWith('.woff2')).length, 6);
  } finally {
    rmSync(dir, { recursive: true });
  }
});

test('builds with Tailwind v3', async () => {
  const config = { presets: [require('krugou-style/tailwind-preset')], content: [{ raw: html }] };
  const { css: out } = await require('postcss')([require('tailwindcss3')(config)])
    .process('@tailwind base; @tailwind utilities;', { from: undefined });
  assert.match(out, /\.bg-canvas\s*\{[^}]*var\(--kg-canvas\)/);
  assert.match(out, /\.bg-primary\\\/50\s*\{[^}]*calc\(0\.5 \* 100%\)/);
  assert.match(out, /\.text-krugou-300/);
  assert.match(out, /font-family: var\(--kg-font-sans\)/);
});
