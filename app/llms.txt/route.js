import { caseStudies } from '../../lib/case-studies.mjs';
import notes from '../../lib/field-notes.json';
import { llmsText } from '../../lib/llms.mjs';
import { experience, projects } from '../content';
import { LABS } from '../labs/labs.mjs';

export const dynamic = 'force-static';

export function GET() {
  return new Response(llmsText({ projects, experience, caseStudies, notes, labs: LABS }), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
