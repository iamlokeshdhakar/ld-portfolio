import { countdownOf, isOpen, LABS, linkTo, opensLong } from './labs/labs.mjs';

/** The lab cards take their facts from labs.mjs, so a launch or a new number changes only that file. */
function labProject(id, project) {
  const lab = LABS.find((item) => item.id === id);
  const count = (what) => lab.inside.find((item) => item.what === what).count;
  return {
    ...project, slug: `${id}-lab`, title: `${lab.name}.`, visual: id,
    description: project.description(count('lessons'), count('labs')),
    href: linkTo(lab) ?? countdownOf(lab) ?? '/labs', status: isOpen(lab) ? null : opensLong(lab),
  };
}

export const projects = [
  {
    slug: 'knowledge-graph', number: '01', kind: 'PRODUCT ENGINEERING · AXY', title: 'A safer way to edit a knowledge graph.',
    description: 'A collaborative submission and review workflow that protects a live scientific graph from conflicting or unreviewed edits.',
    detail: 'PRODUCT DESIGN / DISTRIBUTED SYSTEMS', color: 'lilac', visual: 'graph',
    href: '/case-studies/knowledge-graph', caseStudy: '/case-studies/knowledge-graph', action: 'Read the case study',
  },
  {
    slug: 'hybrid-retrieval', number: '02', kind: 'APPLIED AI · AXY', title: 'RAG search built for discovery.',
    description: 'A hybrid RAG retrieval pipeline and benchmark harness built to expose where scientific search falls short.',
    detail: 'HYBRID SEARCH / APPLIED AI', color: 'blue', visual: 'search',
    href: '/case-studies/hybrid-retrieval', caseStudy: '/case-studies/hybrid-retrieval', action: 'Read the case study',
  },
  labProject('nearest', {
    number: '03', kind: 'INTERACTIVE COURSE · QDRANT', detail: 'VECTOR SEARCH / WORKING MODELS', color: 'night',
    description: (lessons, labs) => `I built ${lessons} lessons and ${labs} browser labs that explain Qdrant, from the first vector to the source code.`,
  }),
  labProject('keyspace', {
    number: '04', kind: 'INTERACTIVE COURSE · REDIS', detail: 'DATA IN MEMORY / WORKING MODELS', color: 'umber',
    description: (lessons, labs) => `The same idea for Redis, with ${lessons} lessons and ${labs} labs. Crash a server or fill its memory, and see what survives.`,
  }),
  labProject('arcadedb', {
    number: '05', kind: 'INTERACTIVE COURSE · ARCADEDB', detail: 'DATA MODELS / RECORDED ANSWERS', color: 'moss',
    description: (lessons, labs) => `${lessons} lessons and ${labs} labs on one database for many kinds of data. Guess what it will do, then compare your guess with a recorded answer.`,
  }),
  {
    slug: 'scope-seeker', number: '06', kind: 'STARTUP PROJECT · COLLEGE', title: 'Scope Seeker.',
    description: 'A student startup attempt to make job discovery more relevant. Three of us built most of the frontend before pausing during placements.',
    detail: 'PRODUCT RESEARCH / FRONTEND PROTOTYPE', color: 'peach', visual: 'scope',
    href: 'https://scopeseeker-frontend.vercel.app/', caseStudy: '/case-studies/scope-seeker', action: 'Visit project', code: 'https://github.com/iamlokeshdhakar/scope-seeker',
  },
  {
    slug: 'easy-task', number: '07', kind: 'COLLABORATIVE WEB APP', title: 'Easy Task.',
    description: 'A project management app for organizing work, tracking progress, and collaborating as a team.',
    detail: 'NODE.JS / MONGODB / SOCKET.IO', color: 'lime', visual: 'tasks',
    href: 'https://easy-task.onrender.com/', action: 'Visit project', code: 'https://github.com/iamlokeshdhakar/easy-task-project-management',
  },
  {
    slug: 'medianeeti', number: '08', kind: 'DIGITAL EXPERIENCE', title: 'Medianeeti.',
    description: 'A digital home for a creative and marketing agency, designed to introduce its work and services.',
    detail: 'NEXT.JS / TYPESCRIPT / TAILWIND CSS', color: 'sand', visual: 'studio',
    href: 'https://medianeeti.in/', action: 'Visit project',
  },
  {
    slug: 'cameras-inside', number: '09', kind: 'PORTFOLIO WEBSITE', title: 'Cameras Inside.',
    description: 'A responsive portfolio for a professional photographer, built to put imagery and storytelling first.',
    detail: 'NEXT.JS / TYPESCRIPT / TAILWIND CSS', color: 'rose', visual: 'camera',
    href: 'https://camerasinside.vercel.app/', action: 'Visit project',
  },
];

export const experience = [
  {
    number: '01', company: 'Axy Inc', role: 'Founding Engineer', date: 'AUG 2025 — PRESENT', place: 'REMOTE',
    intro: 'The first engineer hired, helping take a scientific knowledge graph from an early prototype to production.',
    highlights: [
      'Co-designed the platform architecture and built distributed systems supporting millions of knowledge graph entities.',
      'Shipped researcher submission and review workflows, from conflict detection to safe graph merging.',
      'Owned key parts of the applied AI pipeline, including hybrid retrieval, reranking, and evaluation.',
    ],
    tags: ['TypeScript', 'Next.js', 'Python', 'AWS', 'Qdrant'],
  },
  {
    number: '02', company: 'AlphaBI', role: 'Full-Stack Developer', date: 'FEB 2024 — JUL 2025', place: 'SURAT, INDIA',
    intro: 'Turned customer needs into production software across industrial IoT, laboratory operations, and internal tools.',
    highlights: [
      'Re-engineered an IoT monitoring platform, delivering 10+ production pages for monitoring, alerts, and analytics.',
      'Contributed to a backend migration from Express.js to Fastify and worked with real-time data using WebSockets and Kafka.',
      'Built an internal HRMS and helped lead delivery of a pharmaceutical and laboratory management platform.',
    ],
    tags: ['React', 'Node.js', 'Fastify', 'PostgreSQL', 'WebSockets'],
  },
];

export const skills = [
  { number: '01', title: 'Languages', items: 'TypeScript · JavaScript · Python · SQL' },
  { number: '02', title: 'Frontend', items: 'React · Next.js · Tailwind CSS · TanStack Query' },
  { number: '03', title: 'Backend & systems', items: 'Node.js · Fastify · Express.js · Event-driven architecture' },
  { number: '04', title: 'Data & search', items: 'PostgreSQL · MongoDB · Redis · Qdrant · ArcadeDB' },
  { number: '05', title: 'Applied AI', items: 'RAG · LLM integration · Embeddings · Hybrid search · Reranking' },
  { number: '06', title: 'Cloud & tooling', items: 'AWS · Kafka · Docker · Turborepo · Vitest · Playwright' },
];
