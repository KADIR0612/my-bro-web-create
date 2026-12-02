# Area Page Cleanup

## Goal
Keep location pages aligned with Zuber Shaikh's stated service coverage: about 3 km around Gomtipur, with pages only for Gomtipur, Saraspur, Bapunagar, Rakhial, Maninagar, and Amraiwadi.

## Work
- Retain the three existing requested area routes and add the three missing area routes; remove the other 14 area routes and the `/areas` index.
- Add explicit permanent Vercel redirects from every removed area's current path to `/services`.
- Replace the sitemap contents with exactly the homepage, `/services`, `/about`, `/contact`, and the six retained area pages. Omit `<lastmod>` because the project has no authoritative page-specific update timestamps.
- Remove the dead `/areas` navigation entry. Link the six retained area pages from `/services` and the footer with clear anchor text.
- Write distinct Hinglish copy for each retained area, including common jobs, well-known nearby localities, three FAQs, requested service-boundary line, and honest feedback/photo placeholders. Preserve existing call/WhatsApp actions and the site's styling.
- Add homepage Electrician JSON-LD with the six selected areas only and no ratings; preserve the existing FAQ schema.

## Technical details
- Keep area content in the shared `AreaPage` data and render it through `AreaDetail`.
- Use the existing Vercel public domain for canonicals and sitemap URLs; let the router regenerate its route tree from route files.
- Verify the six routes, metadata, content length, links, sitemap entries, redirect configuration, schema, preview rendering, and project diagnostics.
