# Search and sharing

The canonical origin defaults to `https://lokeshdhakar.in`. If the portfolio is deployed at a different canonical domain, set `NEXT_PUBLIC_SITE_URL` to that origin before building and redeploying. The same setting is used for canonicals, Open Graph URLs, structured data, robots, and the sitemap. Configure host-level redirects separately so alternate domains redirect to the preferred domain.

The sitemap is generated from the case-study data and `lib/field-notes.json`; new notes appear automatically after a build. The site does not invent publication or modification dates. Icon files are under `app/`.

The share image is drawn in `app/share-picture.jsx` and served by `app/opengraph-image.jsx`. Every page uses it except the labs page, which has its own in `app/labs/`. When the picture changes, raise the number at the end of its address in `lib/seo.mjs`, because chat and social apps keep the picture they fetched for an address.

`/llms.txt` gives AI assistants a plain-text overview of the site. `lib/llms.mjs` builds it from the same data as the pages, so new notes, case studies, and lab launches appear in it after a build.

After deployment, check that `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/favicon.ico`, and `/opengraph-image` load on the public domain, and inspect representative pages with Google Search Console's URL Inspection and Rich Results Test. Submit the sitemap in Search Console. Indexing, search snippets, and rich results remain at each search engine's discretion.
