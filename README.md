<div align="center">

<img src="public/images/nexora-icon.png" alt="Nexora logo" width="120" />

<img src="brand/banner.svg" alt="Nexora Digital: Ideas into Digital Experiences" width="100%" />

### A premium creative agency website with a 3D chrome hero, glass UI and a working contact flow

[**View the live website →**](https://nexora-digital-mrzb.vercel.app/)

![Next.js](https://img.shields.io/badge/Next.js-15-0A0A0C?style=flat-square&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-0A0A0C?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-0A0A0C?style=flat-square&logo=tailwindcss&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-React%20Three%20Fiber-0A0A0C?style=flat-square&logo=threedotjs&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-0A0A0C?style=flat-square&logo=vercel&logoColor=white)

</div>

---

## Live

| | |
|---|---|
| **Website** | https://nexora-digital-mrzb.vercel.app/ |
| **Pages** | Home · Services · Work · Pricing · About · Contact |

> Nexora Digital is presented as a creative digital agency concept. The projects Lumora, Finova and Forma are fictional demonstrations. The "Live projects" section links to real products.

## Highlights

- **3D hero**: a chrome orbit sculpture built with React Three Fiber, lit by procedural studio softboxes. It tilts with the pointer and turns with scroll, and phones get a lightweight static version.
- **Glass interface**: frosted cards with an animated orbiting silver border and subtle 3D tilt.
- **Smooth motion**: Lenis smooth scrolling, GSAP ScrollTrigger reveals and Motion for UI interactions. Everything respects `prefers-reduced-motion`.
- **Service packages**: transparent starting prices, with an offers panel on each service card.
- **Working contact form**: React Hook Form and Zod validation on client and server, honeypot and timing spam checks, rate limiting, and delivery by email through Resend.
- **Website assistant**: a floating chat that answers questions about services, pricing and process. It uses AI when an API key is set and answers from the site's own data otherwise.
- **SEO and accessibility**: page metadata, Open Graph image, sitemap, robots, semantic HTML, keyboard navigation and visible focus states.

## Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4, Manrope and Inter |
| 3D | Three.js, React Three Fiber, Drei |
| Animation | GSAP ScrollTrigger, Motion, Lenis |
| Forms | React Hook Form, Zod, Resend |
| Hosting | Vercel |

## Getting started

```bash
npm install            # also creates package-lock.json: commit it
cp .env.example .env.local
npm run dev            # http://localhost:3000
npm run typecheck && npm run build
```

### Environment variables

| Variable | Needed for | Notes |
|---|---|---|
| `RESEND_API_KEY` | Contact form email | Free key from resend.com |
| `CONTACT_TO` | Contact form email | Your inbox. While testing with Resend's shared sender, use the email you signed up with |
| `CONTACT_FROM` | Optional | Only after verifying a domain in Resend |
| `ANTHROPIC_API_KEY` | Optional | Enables AI answers in the assistant. Without it, the assistant answers from site data |
| `ANTHROPIC_MODEL` | Optional | Overrides the default model |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Your live address, for sitemap and Open Graph |

Without the Resend settings, the contact API returns a clear error and the form shows it. It never fakes a successful send. Never commit real keys.

## Deploy on Vercel

1. Push the repository to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Add the environment variables above, then deploy.
4. Redeploy after changing variables.

## Project structure

```
app/            routes, API (contact, chat), sitemap, robots, Open Graph image
components/     layout · sections · services · portfolio · three · contact · ui
lib/            site data, pricing, services, projects, schema, GSAP hook
types/          shared types
public/images/  logo and image assets
brand/          brand sheet and README banner
```

Prices, service copy and project content live in `lib/` so they can be edited in one place.

## Before launch

- Replace the placeholder `CONTACT_EMAIL` in `lib/site.ts`.
- Add real social links to the footer.
- Have the Privacy and Terms pages reviewed.
- Replace the mock project previews with real screenshots if desired.
- Run Lighthouse on the deployed URL.

## Author

Built by **Muhammad Ramzan**. See more work in the [portfolio](https://rztech15.github.io/RZ-Portfolio-Website/).
