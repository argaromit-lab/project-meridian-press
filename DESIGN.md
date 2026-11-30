---
name: Sunday broadsheet
description: A dated world-news image with three narrative leads and a lower atlas.
colors:
  paper: "#F7F3EB"
  ink: "#161616"
  rule: "#C8C0B0"
  maroon: "#8E2424"
  sky: "#DCEEFF"
  blue: "#1D4ED8"
  official: "#145A32"
  confirmed: "#1B4F72"
  claim: "#6E3B1E"
  utc: "#203847"
typography:
  date: {fontFamily: Playfair, fontSize: 98px, fontWeight: 700, lineHeight: 1.4}
  month: {fontFamily: PlayfairItalic, fontSize: 98px, fontWeight: 400, lineHeight: 1.4}
  lead: {fontFamily: Playfair, fontSize: 34px, fontWeight: 700, lineHeight: 1.4}
  medium: {fontFamily: Playfair, fontSize: 23px, fontWeight: 700, lineHeight: 1.35}
  figure: {fontFamily: Oswald, fontSize: 57px, fontWeight: 700, lineHeight: 1.25}
  body: {fontFamily: Inter, fontSize: 21px, fontWeight: 400, lineHeight: 1.35}
spacing:
  outerX: 28px
  gutter: 16px
  card: 12px
  lead: 14px
rounded:
  report: 0px
  region: 12px
---

# Sunday broadsheet

The user's explicit composition governs this static image. The 2048 × 2048
source is reduced to 1024 × 1024 with Lanczos3. It does not reflow like an app.
The date and the three illustrated leads carry the hierarchy at thumbnail
size; supporting facts and briefs are assessed at the full export resolution.

The masthead occupies Y 0–310: Playfair date with italic maroon November,
one-line summary, six sourced KPI cells, twelve colored region pills, and
THE DAY IN UTC. Oswald carries figures, Playfair carries headlines, and Inter
carries explanations and attribution. Four local font faces are loaded.

Three equal lead cards occupy Y 320–785. Each has 14px padding, a numbered
region label, solid epistemic status, a 222px atmospheric vector scene,
an Oswald callout with an explicit meaning, a 34px two-line headline, two
summary lines, and an outlet with a qualified UTC timestamp. The scenes depict
Spain's parliament and ballot, an attributed Hormuz mine claim, and Kyiv's
ceasefire offer. The 101 / 140 ratio refers to the Air Force drone account.

Ten medium cards occupy Y 800–1305 in five columns and two 245px rows, with a
15px row gap. Each has at least 12px padding, a 115px layered SVG illustration,
black number chip, white metric chip, solid status, 23px two-line headline,
one fact, and a source/time row. Scene labels identify data, not app controls.

The lower deck occupies Y 1320–1940. Under Also on Sunday, a 38:62 grid with a
20px gutter divides the atlas and two brief columns. The atlas preserves the
Natural Earth coastline projection and derives all coordinates from the ledger.
Numbered pins 1–13 have white outlines and leader lines; dots 14–46 may share
locations. The thirteen-item key sits to the right. Briefs flow in columns of
17 and 16 single-line rows, with 21px copy, bold location prefixes, 13px outlet
names and 12px full solid status labels. Numbering links reports and map markers.
The coastline contrast filter changes colors while preserving map geometry.

The red DATE CHECK footer occupies Y 1955–2048. Saturday and Monday exclusions
stay separate from Sunday's tally. The Shenzhou landing is Sunday 21:21 UTC
and Monday 05:21 in China; the later Beijing arrival is excluded. The footer
includes the four-status legend and the represented counts from the ledger.

Status colors retain the user's exact meanings: OFFICIAL green, CONFIRMED
blue, REPORTED maroon and CLAIM brown, all with white text. They are static
editorial labels. There are no buttons, transitions, shadows or animations.

Project source and scenes are edited in this repository. Competitive images
remain external references. Renderer provenance is recorded in PROVENANCE.md;
executed checks, comparison scores and remaining limits are in VALIDATION.md.
