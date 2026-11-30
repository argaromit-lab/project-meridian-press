# Artifact provenance

The current composition, CSS, display copy and eleven active story-specific vector
scenes were authored through native file edits inside this original repository.
No source file, reference image or artwork was copied into it from another
folder. Eight secondary reports use the authored landscape SVG scenes, including
a new rugby drawing based on the sourced result rather than an imported image.
`entry.png` is rendered from `index.html` and `edition.js`, rather than generated
by a separate image model or assembled from competitors' pixels.

The shared `G:\bounties\fast-render.mjs` captures the 2048-square document and
reduces it to 1024 square with sharp Lanczos3. `render.mjs` invokes that helper
through the existing global-module resolver and exports a deterministic
256-color PNG without dithering. Artifact hashes and byte counts are recorded
with the executed results in VALIDATION.md and the ignored audit files.

The existing `world-coastline.svg` comes from the prior authored projection of
Natural Earth's public-domain 1:110 million land data. Its source is
https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_land.geojson.
The dataset stays outside this repository; its prior recorded SHA-256 is
`9e0729ee253ca7d7a5c4ae9395fb1902264c5377c52e224d13dd85010e2835d9`.
The asset preserves 119 polygons and 4,427 vertices, excluding Antarctica.
Every pin and dot is projected from the upgraded ledger's coordinates.

The five existing font binaries are retained from the original project;
this upgrade imports no fonts. The page loads four faces: Playfair Bold,
Playfair Italic, Oswald Bold and Inter Regular. `fonts/OFL.txt` preserves their
license notices. The unused existing Fraunces file is retained.

The top-three development references and their refreshed metadata remain in
`G:\kits\news-image-20261129-samples\`. The top-one comparison PNG remains at
`G:\kits\news-image-20261129-top1.png`. None is a deliverable input.
News evidence is independently sourced; URLs, time qualifications, locations
and epistemic categories appear in `ledger.json`. Raw fetched pages, including
failures and rolling-page updates, remain in `.makefun-kit/sources/`.

Critic scores are local comparisons, not official leaderboard grades. Both
unfavorable reviews and provider failures are retained. The RGB critic PNGs
have byte-identical decoded RGB pixels to the indexed candidate PNGs, verified
by `.makefun-kit/upgrade-encoding.mjs`; this changes transport encoding only.
Mistral has no live vision model matching the current official pricing table,
so no Mistral score is claimed. Complete logs remain local.

Transcript bundles come from the harness's unchanged session exports. They
include the original build, this upgrade and the independent review, with
credentials and unrelated personal details redacted by the kit. Missing
harness-owned system-prompt metadata is declared as a gap rather than replaced
with a fabricated prompt. No transcript is reconstructed from memory.
