import test from 'node:test';
import assert from 'node:assert/strict';
import { countLabel, LABS, linkTo, opensLong, opensShort, pageTitle } from '../app/labs/labs.mjs';

const soon = { url: null, opens: '2027-01-01', subject: 'Redis' };
const open = { url: 'https://lab.example', subject: 'Qdrant' };

test('a lab without an address has no link anywhere', () => {
  assert.equal(linkTo(soon), null);
  assert.equal(linkTo(soon, '/labs/rdb'), null);
  assert.equal(linkTo(open, '/labs/hnsw/'), 'https://lab.example/labs/hnsw/');
});

test('the opening day is the same in every time zone, and has a text without a day', () => {
  assert.equal(opensLong(soon), 'Opens January 1, 2027');
  assert.equal(opensShort(soon), 'Jan 1');
  assert.equal(opensLong({ url: null }), 'Not open yet');
  assert.equal(opensShort({ url: null }), 'Soon');
});

test('the title and the count follow the labs that are open', () => {
  assert.equal(pageTitle([open, soon]), 'Labshelf: learn Qdrant by doing');
  assert.equal(countLabel([open, soon]), 'One open, one coming');
  assert.equal(pageTitle([open, { ...soon, url: 'https://two.example' }]), 'Labshelf: learn Qdrant and Redis by doing');
  assert.equal(countLabel([open, { ...soon, url: 'https://two.example' }]), 'Two labs so far');
});

test('every lab has a unique id and color, and addresses that join its paths', () => {
  assert.equal(new Set(LABS.map((lab) => lab.id)).size, LABS.length);
  assert.equal(new Set(LABS.map((lab) => lab.color)).size, LABS.length);
  for (const lab of LABS) {
    if (lab.url) assert.match(lab.url, /^https:\/\/[^/]+$/);
    for (const question of lab.questions) assert.ok(question.path.startsWith('/'));
  }
});
