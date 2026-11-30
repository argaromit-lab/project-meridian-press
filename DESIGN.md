---
name: Sunday broadsheet
description: One dated, attributed world-news image with three large leads and a sourced lower deck.
colors:
  paper: "#F7F3EB"
  ink: "#161616"
  rule: "#C8C0B0"
  maroon: "#8E2424"
  sky: "#DCEEFF"
  blue: "#1D4ED8"
  official: "#145A32"
  confirmed: "#1B4F72"
  reported: "#8E2424"
  claim: "#6E3B1E"
  utc: "#203847"
typography:
  date: {fontFamily: Playfair, fontSize: 116px, fontWeight: 700, lineHeight: 1.35}
  month: {fontFamily: PlayfairItalic, fontSize: 116px, fontWeight: 400, lineHeight: 1.35}
  lead: {fontFamily: Playfair, fontSize: 56px, fontWeight: 700, lineHeight: 1.4}
  medium: {fontFamily: Playfair, fontSize: 34px, fontWeight: 700, lineHeight: 1.35}
  figure: {fontFamily: Oswald, fontSize: 74px, fontWeight: 700, lineHeight: 1.05}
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

This is a fixed 2048 × 2048 editorial image, not a responsive app. The final
artifact is reduced to 1024 × 1024 with Lanczos3. A warm newsprint ground,
Playfair headlines, Oswald figures, Inter explanations and solid epistemic
labels establish the visual language. Four bundled font faces load locally.

The masthead occupies Y 0–306: a dominant Sunday date with an italic maroon
month, one-line editorial summary, six KPI cells, regional pills and the UTC
chronology rail. The summary frames the edition without repeating the three
lead headlines.

Three equal lead cards occupy Y 316–810. They have 14px inset padding,
illustrated scenes, 74px figures, 56px headlines, concise summaries, named
outlets and qualified times. The three stories cover Spain's election result,
the attributed Hormuz tanker claim and Zelensky's ceasefire offer. The separate
drone ratio is attributed to Ukraine's Air Force.

Ten secondary stories and the locator occupy Y 822–1556. The first nine reports
fill three columns and three 166px rows. The tenth sits in the first column of
the 200px final row; the map spans the other two columns. Portrait SVG scenes
sit beside 34px headlines, facts, sources, times and status labels. The map
shows the thirteen numbered lead/secondary pins, 33 additional dots and a
thirteen-place key. All coordinates derive from `ledger.json`.

The lower deck occupies Y 1558–1950. After “Also on Sunday,” 33 one-line briefs
flow in three columns of eleven. Each line retains its report number, location-
led copy, outlet and full epistemic label. The DATE CHECK footer occupies
Y 1955–2048 and distinguishes excluded Saturday and Monday events from Sunday's
count. The Shenzhou landing is Sunday 21:21 UTC / Monday 05:21 in China; the
later Beijing arrival is excluded.

Status colors retain their editorial meanings: OFFICIAL green, CONFIRMED blue,
REPORTED maroon and CLAIM brown, each with white text. Cards have at least 12px
padding. There are no controls, transitions, shadows or animations. At 300px,
the date, lead scenes and major figures remain the scan hierarchy; the full
brief text is intended for the full-size export.

The source composition and scenes are authored here. Competitive screenshots
are comparison references only. Artifact provenance is recorded in
`PROVENANCE.md`; executed checks and reviewer limitations are in
`VALIDATION.md`.
