# CHA-46 Dashboard Prototype (Next.js)

Light-themed Next.js/TypeScript/Tailwind rebuild of the Layer 1 / Layer 2 phishing-detection dashboard, based on `CHA-46_Solution_Approach.pdf`.

## Run it

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Structure

- `/app/layer1` — **fully implemented**: hero, "the gap" argument, two-source intake merge, interactive 5-node Tier 1 pipeline with a live gauge, interactive age-gap sliders, and the Genuine / Ambiguous / Phishing decision branch.
- `/app/layer2` — **partially implemented**: arrival hero and the static "Spot the Difference" comparison panel are built; the Tier 2 visual-similarity pipeline, YOLO logo fallback, and final evidence dashboard are placeholder blocks labeled "UNDER DEVELOPMENT".

## Notes

- No `<canvas>` background effects or animated SVG motion paths — kept intentionally lightweight per the styling brief.
- Colors use Tailwind's default palette (slate base, teal accent for Layer 1, violet accent for Layer 2) instead of the original dark/neon theme.

<!--TRACKER_START-->
<!--TRACKER_END-->
