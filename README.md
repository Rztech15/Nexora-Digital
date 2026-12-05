# Nexora Digital

Luxury editorial website: Next.js (App Router), TypeScript, Tailwind v4, React Three Fiber hero, GSAP ScrollTrigger, Motion, Zod + React Hook Form, Resend.

## Run locally
```bash
npm install            # also creates package-lock.json: commit it
cp .env.example .env.local
npm run dev
npm run typecheck && npm run build
```
Env vars: `RESEND_API_KEY`, `CONTACT_TO` (your inbox), optional `CONTACT_FROM` (needs a domain verified in Resend; otherwise Resend's test sender is used and mail only reaches the email you signed up with), `NEXT_PUBLIC_SITE_URL`. Without the key and inbox, the contact API returns a clear 503 and the form shows an error; it never fakes success.

## AI assistant
A floating chat widget answers visitor questions about services, pricing and process, grounded in the site's own data (`lib/assistant-knowledge.ts`). It needs `ANTHROPIC_API_KEY`; without it the widget is hidden in production (and shows a setup note in development). Messages are rate-limited per IP and capped in length.

## Put it on GitHub
```bash
git remote add origin https://github.com/<you>/nexora-digital.git
git push -u origin main
# or with GitHub CLI: gh repo create nexora-digital --private --source=. --push
```
CI (`.github/workflows/ci.yml`) runs typecheck and build on every push.

## Deploy on Vercel
Import the repo at vercel.com/new, add the four env vars above, deploy. Set `NEXT_PUBLIC_SITE_URL` to your live domain so the sitemap and Open Graph URLs are correct.

## Before launch
Replace `CONTACT_EMAIL` in `lib/site.ts`, add real social links in the footer, have Privacy/Terms reviewed, swap the abstract project previews for real images in `public/images`, and run Lighthouse on the deployed URL.

## Structure
`app/` routes · `components/{layout,sections,services,portfolio,three,contact,ui}` · `lib/` data, schema, GSAP hook · `types/`
