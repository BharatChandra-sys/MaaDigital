# Pending client input, needed before launch

Nothing below has been invented in the code. Missing values are hidden, or the site falls back to safe defaults.
Edit **`src/lib/site.ts`** for business facts and **`src/lib/services.ts`** / **`src/lib/home.ts`** for content.

## Business facts → `src/lib/site.ts`
- [ ] Logo files (SVG preferred) → `public/brand/`, then swap in `src/components/Logo.tsx`, `src/app/icon.tsx`
- [ ] PIN code, and whether the locality should read Balanagar or Kukatpally Y-Junction (Ashoka One Mall is listed publicly at Kukatpally Y-Junction, 500072)
- [ ] Google Maps pin link (`mapsUrl`) and verified coordinates (`geo`)
- [ ] Primary phone (`phone`), WhatsApp number (`whatsapp`), email (`email`)
- [ ] Opening hours (`hours`)
- [ ] Instagram / Facebook URLs, if any
- [ ] Are the "MAA Digital Graphics" (IndiaMART) or "Maa Digitals" (Facebook) listings this business?
- [ ] Domain name → set `NEXT_PUBLIC_SITE_URL` in Vercel

## Content to confirm → `src/lib/services.ts`, `src/lib/home.ts`
- [ ] Each service's "Common uses" and "Typical materials" lists
- [ ] LED page: are acrylic letters, backlit flex boxes and ACP offered?
- [ ] Installation offered? (LED FAQ + "How an order works" step 4)
- [ ] Is all printing and cutting done in-house? ("How an order works" step 3)
- [ ] Material advice before printing (homepage reason 3)

## Photos → `public/work/`, then set `src` + `caption` on each shot
Every placeholder on the site shows its own shot brief. In short:
- Shopfront with sign (hero), ideally lit at dusk
- Each machine running: solvent / eco-solvent, UV, laser, router
- 3–6 finished jobs per service, LED signs at night + day
- Captions: service · material · area (e.g. "LED Signage · Acrylic letters · Kukatpally")

## Launch switches (Vercel environment variables)
- `NEXT_PUBLIC_SITE_URL=https://<domain>`
- `NEXT_PUBLIC_ALLOW_INDEXING=true`: **only** after the items above are done. Until then every page is `noindex` and robots.txt disallows crawling.
