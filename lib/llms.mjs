import { countdownOf, isOpen, linkTo, opensLong, pageDescription } from '../app/labs/labs.mjs';
import { siteDescription, siteName, siteUrl } from './seo.mjs';

const page = (path) => new URL(path, siteUrl).toString();
/** "AUG 2025 — PRESENT" becomes "Aug 2025 to Present". */
const period = (date) => date.replace(' — ', ' to ').replace(/[A-Z]{2,}/g, (word) => word[0] + word.slice(1).toLowerCase());
const link = (name, url, about) => `- [${name}](${url}): ${about}`;

/** A lab that isn't open yet says when it opens, and has a link only to its countdown. */
function labLine(lab) {
  const about = `${isOpen(lab) ? '' : `${opensLong(lab)}. `}${lab.about}`;
  const url = linkTo(lab) ?? countdownOf(lab);
  return url ? link(lab.name, url, about) : `- ${lab.name}: ${about}`;
}

/** The site in one text for AI assistants, in the format of llmstxt.org. Every line comes from the data that the pages use. */
export function llmsText({ projects, experience, caseStudies, notes, labs }) {
  const other = projects.filter((project) => !project.caseStudy && !labs.some((lab) => lab.id === project.visual));
  return `# ${siteName}

> ${siteDescription}

${experience.map((job) => `- ${job.role}, ${job.company} (${period(job.date)}): ${job.intro}`).join('\n')}

## Main pages

${[
    link('Portfolio', page('/'), 'About, selected work, experience, skills, education and contact.'),
    link('Engineering case studies', page('/case-studies'), 'All case studies.'),
    link('Labshelf', page('/labs'), pageDescription),
    link('Field Notes', page('/notes'), 'Thoughts on founding engineering, systems, and applied AI.'),
  ].join('\n')}

## Case studies

${caseStudies.map((study) => link(study.name, page(`/case-studies/${study.slug}`), study.intro)).join('\n')}

## Labs

${labs.map(labLine).join('\n')}

${notes.categories.map((category) => `## Field Notes: ${category.title.replace(/\.$/, '')}

${notes.posts.filter((post) => post.category === category.id).map((post) => link(post.title.replace(/\.$/, ''), page(`/notes/${post.slug}`), post.description)).join('\n')}`).join('\n\n')}

## Other projects

${other.map((project) => link(project.title.replace(/\.$/, ''), project.href, project.description)).join('\n')}

## Profiles

- [GitHub](https://github.com/iamlokeshdhakar)
- [LinkedIn](https://www.linkedin.com/in/iamlokeshdhakar/)
`;
}
