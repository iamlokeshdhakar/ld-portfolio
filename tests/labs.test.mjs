import test from 'node:test';
import assert from 'node:assert/strict';
import { countdownOf, countLabel, isOpen, LABS, linkTo, opensLong, opensShort, pageTitle } from '../app/labs/labs.mjs';

const soon = { url: null, opens: '2027-01-01', subject: 'Redis' };
const open = { url: 'https://lab.example', subject: 'Qdrant' };
const countdown = { url: 'https://soon.example', opens: '2027-01-15', subject: 'ArcadeDB' };

test('a lab without an address has no link anywhere', () => {
  assert.equal(linkTo(soon), null);
  assert.equal(linkTo(soon, '/labs/rdb'), null);
  assert.equal(linkTo(open, '/labs/hnsw/'), 'https://lab.example/labs/hnsw/');
});

test('a lab that is online before its opening day counts as coming, and links only to its countdown', () => {
  assert.equal(isOpen(countdown), false);
  assert.equal(linkTo(countdown), null);
  assert.equal(linkTo(countdown, '/labs/transactions'), null);
  assert.equal(countdownOf(countdown), 'https://soon.example/');
  assert.equal(countLabel([open, soon, countdown]), 'One open, two coming');
  assert.equal(pageTitle([open, soon, countdown]), 'Labshelf: learn Qdrant by doing');
  assert.equal(countdownOf(soon), null);
  assert.equal(countdownOf(open), null);
});

test('a lab opens when its opening day is taken away', () => {
  const { opens, ...launched } = countdown;
  assert.equal(isOpen(launched), true);
  assert.equal(countdownOf(launched), null);
  assert.equal(linkTo(launched), 'https://soon.example/');
});

test('the opening day is the same in every time zone, and has a text without a day', () => {
  assert.equal(opensLong(soon), 'Opens January 1, 2027');
  assert.equal(opensShort(soon), 'Jan 1');
  assert.equal(opensLong({ url: null }), 'Not open yet');
  assert.equal(opensShort({ url: null }), 'Soon');
});

test('the title and the count follow the labs that are open', () => {
  const launched = { url: 'https://two.example', subject: 'Redis' };
  assert.equal(pageTitle([open, soon]), 'Labshelf: learn Qdrant by doing');
  assert.equal(countLabel([open, soon]), 'One open, one coming');
  assert.equal(pageTitle([open, launched]), 'Labshelf: learn Qdrant and Redis by doing');
  assert.equal(countLabel([open, launched]), 'Two labs so far');
});

test('every lab has a unique id and color, and addresses that join its paths', () => {
  assert.equal(new Set(LABS.map((lab) => lab.id)).size, LABS.length);
  assert.equal(new Set(LABS.map((lab) => lab.color)).size, LABS.length);
  for (const lab of LABS) {
    if (lab.url) assert.match(lab.url, /^https:\/\/[^/]+$/);
    for (const question of lab.questions) assert.match(question.path ?? '/', /^\//);
  }
});
