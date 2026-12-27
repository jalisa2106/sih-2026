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
### Project snapshot

**Total commits:** 2

**Contributors:** Jalisa Malik (2)

**Languages:** HTML 85.3% · TypeScript 14.5% · JavaScript 0.1% · CSS 0.1%

### Latest commits

| Commit | Message | Author | Date |
|---|---|---|---|
| [`d824fd8`](https://github.com/jalisa2106/sih-2026/commit/d824fd8c888871eac738a6045d905417f0fca719) | ci: add README tracker | Jalisa Malik | 2026-12-27 |
| [`8c97908`](https://github.com/jalisa2106/sih-2026/commit/8c97908c67734b6835f341cf848786e0890ef6cb) | Initial commit | Jalisa Malik | 2026-08-20 |

<sub>Tracker last ran: 27 Dec 2026, 04:30 PM IST</sub>
<!--TRACKER_END-->
