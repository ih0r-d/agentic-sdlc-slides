const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...index.matchAll(/<script\s+src="([^"]+)"[^>]*>/g)].map(match => match[1]);
const context = vm.createContext({ console });
for (const src of scripts.filter(src => src !== 'app.js')) {
  vm.runInContext(fs.readFileSync(path.join(root, src), 'utf8'), context, { filename: src });
}
const deck = JSON.parse(vm.runInContext('JSON.stringify(slides.map(({title,html,notes,revealSteps})=>({title,html,notes,revealSteps})))', context));

test('presentation loads all 28 slides from the actual index script order', () => {
  assert.equal(deck.length, 28);
  assert(deck.every(slide => slide.title && slide.html.length > 100 && slide.notes.length > 25));
  assert.equal(scripts.at(-1), 'app.js');
});
test('four task classes have separate slides, each with its own stage reveal', () => {
  const routes = deck.filter(s => /^(Feature|Bugfix|Prototype|Infrastructure) · /.test(s.title));
  assert.deepEqual(routes.map(s => s.title.split(' · ')[0]), ['Feature','Bugfix','Prototype','Infrastructure']);
  assert.deepEqual(routes.map(s => s.revealSteps), [8,6,4,7]);
});
test('each progressive slide declares consecutive fragment steps with no gaps', () => {
  for (const slide of deck) {
    const steps = [...slide.html.matchAll(/data-reveal="(\d+)"/g)].map(m => +m[1]);
    assert.deepEqual([...new Set(steps)].sort((a,b) => a-b),
      Array.from({length: slide.revealSteps}, (_,i)=>i+1), slide.title);
  }
});
test('capability matrix has eight rows and retains all four columns', () => {
  const matrix = deck.find(s => s.title === 'Stage → Skill → Artifact → Gate');
  assert.equal(matrix.revealSteps, 8);
  assert.equal([...matrix.html.matchAll(/<tr data-reveal="/g)].length, 8);
  for (const header of ['Stage','Agent skills','Output artifacts','Quality gate']) {
    assert(matrix.html.includes('scope="col">'+header+'</th>'));
  }
});
test('static site references are relative, existing files', () => {
  assert(scripts.length > 3);
  for(const src of [...scripts, 'style.css']) {
    assert(!src.startsWith('/') && !src.includes('://'));
    assert(fs.statSync(path.join(root, src)).isFile());
  }
});
