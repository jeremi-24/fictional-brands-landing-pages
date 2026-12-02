import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { CALLS_PICTURE, LANGS, LOGO, PICTURE, site } from '../src/content/site.ts';

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');

// the lock file must install anywhere: a package pointing outside the project (a shared node_modules) breaks the deployment
const lock: { packages: Record<string, { link?: boolean }> } = JSON.parse(read('../package-lock.json'));
for (const [name, entry] of Object.entries(lock.packages)) assert.ok(!entry.link && !name.startsWith('..'), `package-lock.json: ${name} points outside the project`);

// every file index.html links to from the site root exists
for (const [, src] of read('../index.html').matchAll(/<link [^>]*href="(\/[^"]+)"/g)) assert.ok(existsSync(new URL(`../public${src}`, import.meta.url)), `index.html: missing ${src}`);

// in every language, the questions of the title take turns on one line: each short enough for a phone
for (const lang of LANGS) {
  const { hero } = site[lang];
  assert.ok(hero.title.asks.length > 1 && hero.title.answer.trim(), `${lang}: the title needs questions and an answer`);
  for (const ask of hero.title.asks) assert.ok(ask.length <= 26, `${lang}: title question too long for one line: ${ask}`);
  assert.ok(hero.brief.examples.every((example) => example.length <= 90), `${lang}: a brief example is too long for the field`);
  assert.equal(hero.brief.sources.length, site.fr.hero.brief.sources.length, `${lang}: not the same sources as in French`);
}
// every icon a section names is drawn in Icon.tsx; every subject and promise is whole
const icons = read('../src/components/Icon.tsx');
for (const lang of LANGS) {
  for (const { icon } of [...site[lang].subjects.items, ...site[lang].trust.items]) assert.ok(icons.includes(`  ${icon}:`) || icons.includes(`  '${icon}':`), `${lang}: icon ${icon} is not in Icon.tsx`);
  assert.equal(site[lang].steps.items.length, 3, `${lang}: the steps section shows three steps`);
  assert.ok(site[lang].statement.text.split(' ').length <= 45, `${lang}: the statement is too long to light up word by word`);
}
assert.ok(existsSync(new URL(`../public${LOGO}`, import.meta.url)), `missing ${LOGO}`);
// the photos may still be on their way: listed, not failed
const photos = [...site.fr.trades.items.map((item) => item.picture), site.fr.closing.picture, CALLS_PICTURE].filter((src) => !existsSync(new URL(`../public${src}`, import.meta.url)));
if (photos.length) console.log(`photos still to add: ${photos.join(', ')}`);
for (const lang of LANGS) assert.equal(site[lang].pricing.plans.filter((plan) => plan.badge).length, 1, `${lang}: one plan, and one only, is set apart`);
assert.ok(existsSync(new URL(`../public${PICTURE}`, import.meta.url)), `missing ${PICTURE}`);
console.log('parlo: ok');
