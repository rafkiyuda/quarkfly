# Quarkfly website

Company profile site for Quarkfly Tech Solutions.

Built with Next.js (App Router, static export), TypeScript, Tailwind CSS v4 and Motion.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in ./out
```

## Where things live

- `lib/site.ts` holds every piece of copy: services, process, values, vision and mission, FAQ, contact details. Change wording there.
- `components/` holds one file per section. `particle-bird.tsx` draws the hero logo from particles.
- `public/brand/` holds the logo files.

## Before launch

- Set the real email and WhatsApp number in `lib/site.ts` (marked TODO).
- Fill `clients` and `testimonials` in `lib/site.ts` once clients agree to be named. Those sections stay hidden while the lists are empty.
- Confirm the FAQ answers.
- Connect the contact form to a real endpoint. It currently opens the visitor's email app.
