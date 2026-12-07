import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { LANGS, PHOTOS, PRICES, VEHICLES, site } from '../src/content/site.ts';
import { findVehicle, monthlyPrice } from '../src/logic.ts';

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');
const isThere = (path: string) => existsSync(new URL(path, import.meta.url));

// the lock file must install anywhere: a package pointing outside the project (a shared node_modules) breaks the deployment
const lock: { packages: Record<string, { link?: boolean }> } = JSON.parse(read('../package-lock.json'));
for (const [name, entry] of Object.entries(lock.packages)) assert.ok(!entry.link && !name.startsWith('..'), `package-lock.json: ${name} points outside the project`);

// every file index.html takes from the site root exists
for (const [, src] of read('../index.html').matchAll(/(?:<link [^>]*href|property="og:image" content)="(\/[^"]+)"/g)) assert.ok(isThere(`../public${src}`), `index.html: missing ${src}`);

for (const file of [PHOTOS.hero.file, PHOTOS.closing, ...PHOTOS.fleets, ...PHOTOS.steps]) assert.ok(isThere(`../public/photos/${file}`), `missing picture: public/photos/${file}`);

// pictures and prices are matched by position, so every language needs lists as long as the French ones
const shape = (value: unknown): unknown =>
  Array.isArray(value) ? value.map(shape) : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, shape(inner)])) : typeof value;
for (const lang of LANGS) assert.deepEqual(shape(site[lang]), shape(site.fr), `${lang}: not the same lists as in French`);
assert.equal(site.fr.fleets.cards.length, PHOTOS.fleets.length, 'one picture per fleet card');
assert.equal(site.fr.steps.items.length, PHOTOS.steps.length, 'one picture per step');
assert.equal(site.fr.pricing.plans.length, PRICES.length, 'one price per plan');

assert.equal(findVehicle(VEHICLES, ' rd 204 ')?.id, 'RD-204');
assert.equal(findVehicle(VEHICLES, 'rd117')?.id, 'RD-117');
assert.equal(findVehicle(VEHICLES, 'RD-2'), undefined, 'a partial number finds nothing');
assert.equal(findVehicle(VEHICLES, ''), undefined);
assert.equal(monthlyPrice(6, false), 6);
assert.equal(monthlyPrice(6, true), 5);
assert.equal(monthlyPrice(0, true), 0);

console.log('rode: ok');
