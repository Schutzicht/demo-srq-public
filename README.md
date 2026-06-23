# SRQ Public Adjusters — demo (Agensea)

Premium redesign demo for **SRQ Public Adjusters**, a licensed public insurance adjusting firm in Sarasota, Florida (cold-outreach lead — contact Marcy / manager Nick A.).

Original site: https://srqpublicadjusters.com/ — all copy, services, testimonials, ratings and recovery figures scraped from there (nothing invented).

## Design system — "Settlement" (fintech-grade advocacy)
Chosen via a judged multi-direction design exploration. A cool, instrument-grade trust system built on one idea: a public adjuster sells a bigger, truer number than the insurer first offered, so every figure feels *audited*.

- **Type (three voices, policed):** Geist for all structure/headlines (sentence case), Inter for prose, **JetBrains Mono for the evidence layer only** — money, deltas, eyebrows, credentials, gauge readouts (tabular-nums). No serif, ever.
- **Palette:** cool slate ink (`#0b0f14`→`#2a3540`) + warm-cool paper (`#f3f1ec`/`#fbfaf7`) + one **Verified Blue** accent (`#1c6cf2`). Semantic only: green = recovered/gain, red-orange = the gap. Deliberately **no navy + gold**.
- **Motifs:** case-file/dossier index (`01 / Hurricane`), **ledger hairline rows instead of boxy cards**, up-triangle + green deltas, a check-in-square Verified mark + mono credential line, faint 12-col grid rules bleeding through dark sections, cool-duotone real photography, one inverted statement block per key page, a human-warmth anchor (Nick A. portrait).
- **Flat:** hairline borders, no decorative shadows, no glassmorphism, no gold. Calm Emil-grade motion (0.6s reveals, 150ms hovers, `scale(0.97)` active).

## Stack
Astro 6 + Tailwind v4 + TypeScript + Lenis (lerp 0.09). Port **4409**.

```bash
npm install
npm run dev        # http://localhost:4409
npm run generate:images   # Nano Banana Pro brand imagery (needs GEMINI_API_KEY)
```

## Pages
Home, `/claims`, `/estimate` (Gap Analyzer), `/areas`, `/about`, `/contact`. Fully responsive 360px → desktop.

## Signature feature — Settlement Gap Analyzer
`src/components/RecoveryGauge.astro`, two modes:
- **hero** — a fixed "sample claim file" proof gauge that sweeps on enter ($112,000 offered → $160,200 recovered, +$48,200).
- **tool** — interactive: pick a claim type + enter the insurer's offer; a 270° SVG arc sweeps from the insurer offer (red, ring cue) up to the estimated true value (green, triangle cue), with the live recovery figure counting up in mono. Colorblind-safe (shape cues + labels, never color alone). Per-claim uplift ranges in `src/data/claims.ts`. Labelled illustrative / not a guarantee.

Brand assets in `public/img/brand/`. AI imagery in `public/img/generated/` (rendered to cool duotone in CSS).
