import { pageMetadata } from '../../lib/seo.mjs';
import { Labshelf } from './labshelf';
import { pageDescription, pageTitle } from './labs.mjs';

export const metadata = pageMetadata({
  title: pageTitle(), path: '/labs',
  description: pageDescription,
  image: { url: '/labs/opengraph-image', width: 1200, height: 630, alt: 'Labshelf. Open a lab. Take software apart.' },
});

export default function LabsPage() {
  return <>
    <header className="story-header"><a className="brand" href="/" aria-label="Lokesh Dhakar, home">ld<span>.</span></a><a href="/" className="story-back">← <span>Back to portfolio</span></a><a className="story-contact" href="mailto:lokeshdhakar1404@gmail.com">Let’s talk <span aria-hidden="true">↗</span></a></header>
    <main><Labshelf /></main>
  </>;
}
