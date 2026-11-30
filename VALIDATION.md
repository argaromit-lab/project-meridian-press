# Deadline layout correction

The requested single-pass layout uses 35 events across 11 regions and 29
fields: three leads, eight secondary stories and 24 briefs. Ebola is absent
from the ledger and rendered image; card 04 uses AP's verified Sunday rugby
final, France 40–34 South Africa.

## Executed checks

- `entry.png`: 1024 × 1024, 235,141 bytes, below 350,000 bytes.
- Two independent renders through the shared helper produce identical SHA-256:
  `a52e250f4816c95fb3f387c283f938c172a337930e50aa0032694ba58187747e`.
- Two isolated Linux executions with one CPU, no network and read-only project
  mounts both exit 0 and emit the identical PNG; all PNG chunk checksums pass.
- All four bundled faces pass `document.fonts.check()`.
- DOM ranges and SVG bounds: zero clipped text and zero overlapping text;
  minimum story padding 12px; no console, page or network errors.
- Computed type: lead 44px, summary 23px, secondary headline 31px, fact 20px,
  bold brief copy 23px. Source-row auto margins are 4.19px in leads and 0.42px
  in secondary cards; only the 12px required card padding remains below them.
- IDs 1–35 each appear once. Eleven pins and 24 dots match ledger coordinates;
  both brief columns contain twelve rows. Map and briefs end at Y 1950.
- The deterministic design detector passes: severity 0, no gating findings,
  five deliberate data-label/font advisories and no external stylesheets.

This is the user's deadline-bound correction. No fresh multi-pass vision
critique or new official leaderboard score is claimed. The prior critic scores
refer to the preceding 46-report composition, not these pixels. Thumbnail
hierarchy and full-size geometry are different measures; the audit does not
claim every source or brief is comfortably legible at 300px.

The raw audit, shared-render logs and repeat PNG remain in `.makefun-kit/` as
`urgent-audit.json`, `urgent-render.log`, `urgent-repeat.log` and
`urgent-repeat.png`. Submission status must be read from the server receipt.
