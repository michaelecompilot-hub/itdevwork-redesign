# ITDevWork — Redesigned Website

A modern redesign of [itdevwork.com](https://itdevwork.com/), rebuilt with **Next.js 16**
(App Router), **Tailwind CSS v4**, **Framer Motion** and **Lenis** smooth scrolling.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Production:

```bash
npm run build
npm run start
```

## Brand palette (preserved from the original site)

Extracted from the original site's Elementor global kit (`post-7.css`):

| Token       | Hex       | Usage                              |
|-------------|-----------|------------------------------------|
| `deep`      | `#004747` | Primary dark teal (hero, footer)   |
| `pine`      | `#1F5445` | Secondary green-teal               |
| `accent`    | `#6DCB56` | CTA green, highlights              |
| `alert`     | `#DC2626` | Red accent                         |
| `mint`      | `#EEF5F0` | Pale section backgrounds           |
| `smoke`     | `#F9FAFB` | Services section background        |
| `grey`      | `#54595F` | Body text                          |
| `peach`     | `#FFBC7D` | Warm accent                        |

Typography: **DM Sans** (the original site's font), loaded via `next/font`.

## Structure

- `src/app/page.tsx` — homepage composing all sections
- `src/app/services/[slug]/page.tsx` — statically generated detail page for each of the 16 services
- `src/app/careers/page.tsx` — careers page
- `src/data/services.ts` — single source of truth for all 16 services (nav, grid, footer, detail pages, contact form)
- `src/components/` — `Navbar` (mega-menu + scroll progress), `Hero`, `Marquee`, `Services`
  (animated category filtering + 3D-tilt cards), `WhyUs`, `Process` (scroll-linked timeline),
  `AiSpotlight`, `Engagement`, `Contact`, `Footer`

## Animation highlights

- Lenis inertial smooth scrolling with smooth anchor navigation
- Hero: word-by-word 3D headline reveal, mouse-parallax orbs, tilting dashboard card, floating badges
- Services: spring-animated filter pill + layout-animated grid reflow, cursor-tracking card glow
- Process: scroll-progress timeline (horizontal on desktop, vertical on mobile)
- Every section heading, card and checklist item reveals on scroll with staggered springs
- Fully respects `prefers-reduced-motion`

## Images

Section photography lives in `public/images/` (served at `/images/...`, optimized with
`next/image`): Why-Us team panel, the three AI Spotlight cards, Contact, Careers hero
background, and per-category banners on service detail pages (`service-build`,
`service-support`, `service-teams`, `service-growth`). Photos are from Unsplash
(free to use, downloaded locally — not hotlinked). Swap any file in that folder to
replace an image; keep the same filename.

## Contact form

The form validates inputs and opens the visitor's email app addressed to
`info@itdevwork.com` with the enquiry pre-filled (no backend/storage on this site).
To wire a real endpoint later, replace the `mailto:` construction in
`src/components/Contact.tsx` `onSubmit` with a `fetch` call.
