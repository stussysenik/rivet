# rive-mcp-playground

A Next.js landing page that shows its motion system running, not described.

**Reviewed 2026-11-27** · 2026-08-26 → 2026-08-26 · 4 commits

- **What it is** — A Next.js 16 and React 19 landing page with a live Rive hero, an OKLCH token system and a waitlist route.
- **Focus** — Proving a Rive-driven design system on the page itself.
- **Learning outcome** — See an interactive animation in the hero and submit an address to the waitlist API.
- **Innovation** — The hero embeds the Rive runtime rather than a still frame, so the page demonstrates the exact capability it advertises.
- **Build** — one-day build, 4 commits

## Screenshots / evidence

No captured visual surface — no screenshots or screen recordings are committed to this repo.

## Run

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

## Details

- Tokens follow an OKLCH system recorded in DESIGN.md; the scaffold uses Tailwind v4 and `next/font` with Geist.
- Editing `app/page.tsx` hot-reloads the page at http://localhost:3000.
