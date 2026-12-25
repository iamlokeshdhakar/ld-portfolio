import test from 'node:test';
import assert from 'node:assert/strict';
import { projects } from '../app/content.js';
import { LABS, opensLong } from '../app/labs/labs.mjs';

test('the projects are numbered in the order of the page', () => {
  assert.deepEqual(projects.map(({ number }) => number), projects.map((_, index) => String(index + 1).padStart(2, '0')));
});

test('a lab card links to the lab only when the lab has an address', () => {
  for (const lab of LABS) {
    const card = projects.find(({ slug }) => slug === `${lab.id}-lab`);
    assert.ok(card, `${lab.name} is missing from the projects`);
    assert.equal(card.href, lab.url ? `${lab.url}/` : '/labs');
    assert.equal(card.status, lab.url ? null : opensLong(lab));
  }
});
