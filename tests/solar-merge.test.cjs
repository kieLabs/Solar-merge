const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '../public/solar-merge.html'), 'utf8');

test('progression contains exactly the nine requested large solar-system bodies', () => {
  const match = html.match(/const CELESTIAL_BODIES = \[([\s\S]*?)\n  \];/);
  assert.ok(match, 'celestial progression table exists');
  const names = [...match[1].matchAll(/name:\s*'([^']+)'/g)].map(x => x[1]);
  assert.deepEqual(names, ['Pluto','Mercury','Mars','Venus','Earth','Neptune','Uranus','Saturn','Jupiter']);
});

test('all falling worlds have readable name labels and happy face drawing', () => {
  assert.match(html, /drawWorldNameLabel/);
  assert.match(html, /drawHappyFace/);
  assert.match(html, /item\.name/);
});

test('crowded chamber has bounded work and a graceful full-board end state', () => {
  assert.match(html, /maxBodies:\s*38/);
  assert.match(html, /buildCollisionPairs/);
  assert.match(html, /ORBIT CHAMBER FULL/);
  assert.match(html, /deferSaveRun/);
});

test('physics loop caps catch-up work and collision passes', () => {
  assert.match(html, /fixedStep:\s*1\s*\/\s*120/);
  assert.match(html, /maxSubSteps:\s*6/);
  assert.match(html, /collisionPasses:\s*5/);
});

test('all JavaScript-referenced UI ids exist in the game document', () => {
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(x => x[1]));
  const refs = [...html.matchAll(/\$\('([^']+)'\)/g)].map(x => x[1]);
  const missing = [...new Set(refs.filter(id => !ids.has(id)))];
  assert.deepEqual(missing, []);
});

test('legacy small moons and moonlets are absent from the playable progression', () => {
  const match = html.match(/const CELESTIAL_BODIES = \[([\s\S]*?)\n  \];/);
  assert.ok(match);
  assert.doesNotMatch(match[1], /Aegaeon|Anthe|Methone|Pallene|Deimos|Phobos|Mimas|Enceladus|Europa|Ganymede|Titan|Earth Moon|\bIo\b|\bCeres\b/);
});

test('the nine-world progression is ordered by increasing physical diameter', () => {
  const match = html.match(/const CELESTIAL_BODIES = \[([\s\S]*?)\n  \];/);
  const diameters = [...match[1].matchAll(/diameterKm:\s*([\d.]+)/g)].map(x => Number(x[1]));
  assert.equal(diameters.length, 9);
  assert.ok(diameters.every((value, index) => index === 0 || value > diameters[index - 1]));
});

test('Next.js shell embeds the game runtime and is configured for static export', () => {
  const fs = require('node:fs');
  const page = fs.readFileSync(path.join(__dirname, '../app/page.jsx'), 'utf8');
  const config = fs.readFileSync(path.join(__dirname, '../next.config.js'), 'utf8');
  assert.match(page, /iframe/);
  assert.match(page, /solar-merge\.html/);
  assert.match(config, /output:\s*'export'/);
});
