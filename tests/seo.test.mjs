import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { caseStudies } from '../lib/case-studies.mjs';
import { LABS } from '../app/labs/labs.mjs';
import { experience, projects } from '../app/content.js';
import { llmsText } from '../lib/llms.mjs';
import { articleSchema, pageMetadata, profileSchema, serializeJsonLd, sitemapPaths, siteUrl } from '../lib/seo.mjs';

const notes = JSON.parse(await readFile(new URL('../lib/field-notes.json', import.meta.url), 'utf8'));
const { posts } = notes;

test('sitemap covers all portfolio routes without duplicates or invented dates', () => {
  const paths = sitemapPaths(caseStudies, posts);
  assert.equal(paths.length, 4 + caseStudies.length + posts.length);
  assert.equal(new Set(paths).size, paths.length);
  assert.ok(paths.includes('/'));
  assert.ok(paths.includes('/labs'));
  assert.ok(paths.includes(`/notes/${posts.at(-1).slug}`));
});

test('page metadata and structured data use the same canonical URL and author', () => {
  const input = { title: 'A field note', description: 'An engineering note.', path: '/notes/example' };
  const metadata = pageMetadata(input);
  const article = articleSchema(input);
  assert.equal(metadata.alternates.canonical, `${siteUrl}/notes/example`);
  assert.equal(metadata.openGraph.url, article.url);
  assert.equal(article.author.name, 'Lokesh Dhakar');
  assert.equal('datePublished' in article, false);
});

test('profile schema describes the portfolio and safely escapes markup', () => {
  const graph = profileSchema()['@graph'];
  assert.ok(graph.some((item) => item['@type'] === 'ProfilePage'));
  assert.equal(graph.some((item) => item['@type'] === 'FAQPage'), false);
  assert.equal(serializeJsonLd({ text: '</script>' }).includes('</script>'), false);
});

test('llms.txt lists every page of the sitemap, and each lab by whether it is open', () => {
  const build = (labs) => llmsText({ projects, experience, caseStudies, notes, labs });
  const text = build(LABS);
  assert.match(text, /^# Lokesh Dhakar\n\n> /);
  assert.doesNotMatch(text, /undefined|null|\[object/);
  for (const path of sitemapPaths(caseStudies, posts)) assert.ok(text.includes(`](${new URL(path, siteUrl)})`), path);
  const nearest = LABS.find((lab) => lab.id === 'nearest');
  const launched = build([nearest]);
  assert.match(launched, /\[Nearest Lab\]\(https:\/\/nearestlab\.lokeshdhakar\.in\/\): Qdrant/);
  const waiting = build([{ ...nearest, url: null, opens: '2027-01-01' }]);
  assert.match(waiting, /- Nearest Lab: Opens January 1, 2027\. Qdrant/);
  assert.doesNotMatch(waiting, /nearestlab\.lokeshdhakar\.in/);
});
