# MAA Digital Print & Sign: website

Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS 4. Fully static, no backend.

## Run
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (fails if any page stops being static)
npm run lint
```

## Where things live
| What | File |
|---|---|
| Business facts (address, phone, WhatsApp, hours, map) | `src/lib/site.ts` |
| Service pages content (5 pages / 8 services) | `src/lib/services.ts` |
| Homepage content | `src/lib/home.ts` |
| Logo (temporary wordmark) | `src/components/Logo.tsx` |
| Colours / type | `src/app/globals.css` |
| Structured data (LocalBusiness, Service, FAQ, Breadcrumb) | `src/lib/schema.ts` |

**Adding photos:** put files in `public/work/`, then set `src` and `caption` on the matching shot in `services.ts` / `home.ts`. Placeholders swap to real images automatically.

## Deploy (Vercel)
1. Import the GitHub repo in Vercel. Framework preset: Next.js, root directory: `/` (defaults work, no extra config).
2. Set `NEXT_PUBLIC_SITE_URL=https://<domain>`.
3. When everything in `CLIENT-INPUT.md` is done, set `NEXT_PUBLIC_ALLOW_INDEXING=true` and redeploy. Until then the site is `noindex` and robots.txt blocks crawling.
4. Submit `https://<domain>/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

See `CLIENT-INPUT.md` for everything still needed from the client, and `docs/` for the research report and colour palette.
