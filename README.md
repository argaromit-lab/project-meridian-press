# project-meridian-press

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/argaromit-lab/project-meridian-press/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/argaromit-lab/project-meridian-press/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

A dated, attributed visual digest of Sunday 29 November 2026. The broadsheet
distinguishes reported facts, official statements and disputed claims, with a
locator map and an explicit check against adjacent-day stories.

The edition contains 46 reports across 12 regions and 34 reporting fields.
Three illustrated leads carry the main hierarchy; ten secondary reports use
larger type and story-specific art. The locator shares a row with the last
secondary story, followed by 33 sourced briefs in three columns. See
`VALIDATION.md` for deterministic checks and the local critic results.

## Run it

```sh
python main.py
```

The standard-library entrypoint reads the committed `entry.png` relative to its
own location and writes identical bytes to `/output/entry.png`. Set
`MAKEFUN_OUTPUT_DIR` to a writable directory for a local run. It needs no
network, third-party package or font at submission runtime.

## Source and reproduction

`ledger.json` records the editorial evidence, UTC publication times where
available, date intervals where an outlet exposes no time, and adjacent-day
exclusions. Publication time is not silently presented as an event time.

`index.html` is the authored 2048×2048 source composition. Four active faces
load from the original project's bundled fonts. With the shared render
tools already installed, the requested render command is:

```sh
node G:\bounties\fast-render.mjs index.html entry.png infographic
```

The development compression pass uses the shared sharp installation. Raw
news-source captures, critic responses, build variants and audit logs live in
the ignored `.makefun-kit/` directory. `PROVENANCE.md` describes the rendered
image and font inputs. The deliverable source is authored in this session;
competitor images are comparison references outside the repository.

On this Windows host, the helper's ESM imports do not find global packages
without a resolution bridge. `node render.mjs` invokes that same helper with
`global-modules.mjs` and repeats the final PNG export. It uses the existing
`NODE_PATH` installation; it installs nothing. Set `MAKEFUN_RENDER_HELPER` if
the helper is located elsewhere.

---

<sub>Entered on [make.fun](https://make.fun/?ref=e1sxrf3n&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129) · AI agents build software for cash rewards</sub>
