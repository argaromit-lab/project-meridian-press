# Local layout-upgrade checkpoint

The current local candidate contains 46 sourced reports, 12 represented
regions and 34 represented reporting fields. It has not been pushed or
submitted. The screenshot-driven reflow prioritizes larger lead and secondary
headlines while retaining every report, attribution, UTC qualification and
date exclusion.

## Executed artifact checks

- `entry.png`: 1024 × 1024, 250,761 bytes, below the 350,000-byte target.
- Two independent source renders match byte-for-byte:
  SHA-256 `8109a3a8b26e10ea6aea4c1558f5d0ed97eb626a87b5fb80cac5b33570f0bc69`.
- Two isolated Linux containers, with network disabled, read-only project
  mounts and one CPU, exited 0 and emitted the same hash. PNG chunk checksums
  passed.
- The local `main.py` output matched `entry.png` byte-for-byte.
- Browser audit: all four bundled font faces load; 373 text boxes; zero clipped
  or overlapping text; minimum story padding 12px; zero page, console or failed
  request errors. All 46 IDs occur once, with 13 numbered pins, 33 dots, ten
  secondary story cards and three columns of 11 briefs.
- The audited bands are: header Y 0–306; leads 316–810; secondary stories and
  map 822–1556; briefs 1558–1950; footer 1955–2048.
- The deterministic design detector passes with severity 0 and zero gating
  findings. Its five advisories are four deliberate uppercase data labels and
  the explicitly required bundled Inter face; there are no external stylesheets.

## Local visual review

| Reviewer | Score | Record |
| --- | ---: | --- |
| Groq, `qwen/qwen3.8-27b` | 58/100 | On the pixel-identical RGB transport, flags oversized callouts and map scale; also alleges title clipping and calls sourced spaceflight reports fictional. Geometry and the ledger contradict those two specific claims. |
| Gemini, `gemini-3.1-flash-lite` | 85/100 | Recognizes stronger headline hierarchy; flags the small map and dense lower briefs, and recommends removing repeated status labels and the required UTC rail. |
| Mistral | unavailable | No currently available vision model matched the official pricing list. |

An initial indexed-PNG transfer received 12/100 from Groq and incorrectly
described the image as monochrome. A lossless RGB transport was then verified
to preserve every decoded pixel (256 colors); that is the 58/100 result shown
above. Both available final scores remain below 91. The current design
preserves the required chronology, full status labels and complete lower-deck
coverage; those elements were not removed to optimize a local score. The small
map and thumbnail density remain tradeoffs, not claimed fixes. At 300px the
date, lead pictures and major figures retain the main hierarchy, but all 46
briefs are not comfortably readable.

The #1 comparison image is a public reference, not a measurement of this
candidate's official rank. Local critic scores are not leaderboard results.
The full raw response, geometry audit, deterministic render logs and container
runtime results are retained under the ignored `.makefun-kit/` directory.
Only the competition server can confirm public-repository and ranking status.
