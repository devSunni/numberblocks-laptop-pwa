const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');

test('manifest.json is valid, uses orientation any, and separates any/maskable icons', () => {
  const raw = fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8');
  const manifest = JSON.parse(raw);

  assert.equal(manifest.id, './');
  assert.equal(manifest.start_url, './');
  assert.equal(manifest.scope, './');
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.orientation, 'any');
  assert.equal(manifest.lang, 'ko');
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 3);

  let has192Any = false;
  let has512Any = false;
  let has512Maskable = false;

  for (const icon of manifest.icons) {
    assert.notEqual(icon.purpose, 'any maskable', 'Never combine any and maskable in one icon entry');
    const rel = icon.src.replace(/^\.\//, '');
    const full = path.join(ROOT, rel);
    assert.ok(fs.existsSync(full), `Icon file missing on disk: ${rel}`);
    assert.ok(fs.statSync(full).size > 200, `Icon file appears empty: ${rel}`);
    if (icon.sizes === '192x192' && icon.purpose === 'any') has192Any = true;
    if (icon.sizes === '512x512' && icon.purpose === 'any') has512Any = true;
    if (icon.sizes === '512x512' && icon.purpose === 'maskable') has512Maskable = true;
  }

  assert.ok(has192Any, 'Missing 192x192 any PNG icon');
  assert.ok(has512Any, 'Missing 512x512 any PNG icon');
  assert.ok(has512Maskable, 'Missing 512x512 maskable PNG icon');
});

test('index.html has exactly one static manifest link, apple-touch-icon PNG, and no data: manifest injection', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const manifestMatches = html.match(/rel=["']manifest["']/gi) || [];
  assert.equal(manifestMatches.length, 1, 'index.html must declare exactly one manifest link');
  assert.match(html, /<link\s+rel="manifest"\s+href="\.\/manifest\.json"\s*\/?>/);
  assert.doesNotMatch(html, /data:application\/manifest\+json/i);
  assert.match(html, /<link\s+rel="apple-touch-icon"\s+href="\.\/icons\/apple-touch-icon\.png"\s*\/?>/);
  assert.match(html, /<meta\s+name="apple-mobile-web-app-capable"\s+content="yes"\s*\/?>/);
});

test('sw.js parses cleanly and all precached CORE_ASSETS exist on disk', () => {
  const swSource = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  assert.doesNotThrow(() => new Function(swSource));
  assert.match(swSource, /const\s+CACHE_NAME\s*=\s*['"]numberblocks-laptop-v3['"]/);
  assert.match(swSource, /self\.skipWaiting\(\)/);
  assert.match(swSource, /self\.clients\.claim\(\)/);

  const match = swSource.match(/const\s+CORE_ASSETS\s*=\s*\[([\s\S]*?)\];/);
  assert.ok(match, 'CORE_ASSETS array not found in sw.js');
  const entries = [...match[1].matchAll(/['"]([^'"]+)['"]/g)].map((m) => m[1]);
  assert.ok(entries.length >= 10);

  for (const asset of entries) {
    if (asset === './') continue;
    const full = path.join(ROOT, asset.replace(/^\.\//, ''));
    assert.ok(fs.existsSync(full), `SW cached asset missing on disk: ${asset}`);
  }
});

test('All JS files parse cleanly with valid syntax', () => {
  const jsFiles = ['js/characters.js', 'js/led-matrix.js', 'js/audio.js', 'js/chants.js', 'js/games.js', 'js/app.js'];
  for (const rel of jsFiles) {
    const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    assert.doesNotThrow(() => new Function(src), `Syntax error in ${rel}`);
  }
});

test('Touch long-press blocking, 1280x800 landscape split, and Chromium TTS safety guards exist', () => {
  const css = fs.readFileSync(path.join(ROOT, 'styles.css'), 'utf8');
  const appJs = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const audioJs = fs.readFileSync(path.join(ROOT, 'js/audio.js'), 'utf8');

  // Touch long-press CSS + JS guards
  assert.match(css, /-webkit-touch-callout:\s*none/);
  assert.match(css, /user-select:\s*none/);
  assert.match(css, /@media\s*\(min-width:\s*768px\)/);
  assert.match(appJs, /addEventListener\(['"]contextmenu['"]/);
  assert.match(appJs, /addEventListener\(['"]dragstart['"]/);
  assert.match(appJs, /beforeinstallprompt/);
  assert.match(appJs, /127\.0\.0\.1/);

  // Chromium TTS race/pause/watchdog guards
  assert.match(audioJs, /setTimeout\(doSpeak,\s*65\)/);
  assert.match(audioJs, /synth\.paused/);
  assert.match(audioJs, /activeUtterance\s*=\s*u/);
  assert.match(audioJs, /translate\.google\.com\/translate_tts/);
  assert.match(audioJs, /referrerPolicy\s*=\s*['"]no-referrer['"]/);
});
