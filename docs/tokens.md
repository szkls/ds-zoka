# Tokens

Generated from the Figma variable collections by `scripts/build-tokens.mjs`. Source: `tokens/figma/primitives.json`, `semantic-color.json`, `semantic-layout-typo-brand.json`.

| Collection | Modes | Count | CSS prefix | Switch |
|---|---|---|---|---|
| 1a. primitive.color | value | 529 | `--zk-colors-*` | — |
| 1b. primitive.typography | Mode 1 | 80 | `--zk-type-*` | — |
| 1c. primitive.layout | Value | 156 | `--zk-layout-*` | — |
| 2a. brand | Boreal, Sylva | 24 | `--zk-brand-*` | `html[data-brand]` |
| 3a. semantic.color | Light, Dark | 353 | `--zk-{background,text,icon,border,effect}-*` | `html[data-theme]` |
| 3b. semantic.typography | Value | 46 | `--zk-font-*` | — |
| 3c. semantic.layout | Desktop, Mobile | 125 | `--zk-{size,padding,gap,radius,border,spacing,breakpoint,container,effect,opacity}-*`, `--zk-device` | `html[data-device]` |

Text styles: `.zk-text-{xs…11xl}-{regular|medium|semi-bold|bold}`. Effect styles: `--zk-shadow-{xs,sm,md,lg,xl,2xl}`, `--zk-focus-ring-{brand,neutral,error}`.

Full list with values per mode: `src/tokens/resolved.json`.
