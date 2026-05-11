# HAARSH KLEAN Blog Subdomain

This is a Next.js App Router blog hub for a HAARSH KLEAN content subdomain, prepared for Uplift AI blog publishing.

## Files

- `app/page.jsx` renders the public blog hub landing page.
- `app/blog/[slug]/page.jsx` renders individual blog articles from post data.
- `data/posts.json` is the source of truth for Uplift AI blog updates.
- `app/globals.css` contains the HAARSH KLEAN-inspired visual system.
- `components/` contains the header, footer, and interactive blog hub.
- `uplift-ai-template.json` documents the fields Uplift AI should populate.

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` for the blog hub and `/blog/deep-cleaning-checklist-saskatoon-homes` for a sample article.

## Uplift AI Publishing Flow

1. Add or update post objects in `data/posts.json`.
2. Use `slug` for the route at `/blog/[slug]`.
3. Set one post to `"featured": true` for the homepage featured guide.
4. Put rendered article body HTML in `articleHtml`.
5. Put FAQ items in `faq`; the route automatically emits FAQPage schema.
6. Run `npm run build` before deploy.

## Brand Notes

The template follows the live HAARSH KLEAN site direction: black and white palette, refined serif headings, Inter body copy, premium residential cleaning tone, sharp cards, and practical local-service calls to action.
