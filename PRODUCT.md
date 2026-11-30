# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

The user specifies local HTML rendering through the shared Playwright and sharp
render stack. The submission runs a Python standard-library entrypoint offline.

## Users

Readers who missed the world news of Sunday 29 November 2026 and the picture
editors comparing one-image daily digests.

## Product Purpose

Explain the day's consequential events in one dated, attributed news image.

## Operating Context

The bounty reads only `/output/entry.png`. The image is at most 1024 by 1024
pixels and 1 MiB; the user's stricter target is below 350,000 bytes. The source
composition is 2048 by 2048 pixels, reduced with Lanczos3.

## Capabilities and Constraints

Use a verified, deduplicated 35-report ledger. Include source outlets, explicit
epistemic statuses, a UTC chronology, a locator map, and adjacent-day exclusions.
Do not invent exact event times where a source gives only a date. Distinguish a
new Sunday update from the earlier event it updates. The published image is a
single fixed 2048-square editorial composition, reduced to a 1024-square PNG.

## Brand Commitments

The user pins a warm-newsprint broadsheet with a dominant Sunday date, maroon
italic month, three equal leads, and eight illustrated secondary reports in two
rows of four. Lead headlines are 48px, three-line summaries 25px, secondary
headlines 33px and secondary facts 22px. The lower deck puts 24 semibold 26px briefs
in two columns within the left 64%, with a full-height locator in the right
36%. Brief statuses use a colored dot before the number, with the named outlet
inline after the fact. End with a red DATE CHECK footer. The Ebola report is removed; a sourced
AP rugby final replaces it. Use bundled Playfair Display, Oswald and Inter.
The edition represents 11 regions and 29 fields, counted from the ledger.

## Evidence on Hand

The current kit and the top three public visual references live outside this
repository under `G:\kits\news-image-20261129-*`. Raw source evidence and local
verification logs stay in the ignored `.makefun-kit/` directory.

## Product Principles

Attribute allegations to the person or institution making them. Let pictures
explain the stories. Keep counts derived from the ledger. Treat thumbnail
reading as a hierarchy check; assess the small briefs at full resolution.
