# PantryPath

Food and community support across Cincinnati. UI Project 3 by **Aayush Keshari**, working individually.

**Live site:** https://aayushkeshari.github.io/PantryPath/

**Documentation:** https://aayushkeshari.github.io/PantryPath/project.html

[Demo video](https://aayushkeshari.github.io/PantryPath/docs/demo.mp4) · [Transcript](https://aayushkeshari.github.io/PantryPath/docs/demo-transcript.md) · [Study kit](https://aayushkeshari.github.io/PantryPath/docs/usability-study.md) · [Source catalogue](https://aayushkeshari.github.io/PantryPath/docs/resource-sources.json) · [Source download](https://aayushkeshari.github.io/PantryPath/docs/PantryPath-source.zip)

## Real Cincinnati resources

The original eight sample listings have been replaced with **116 sourced service and directory records**: food pantries, soup kitchens and community meals, mobile distributions, meal delivery, community freezers, basic-needs support, and regional directories. Coverage focuses on Cincinnati and Hamilton County, with selected nearby services such as IPM and LIFE. Some organizations have separate records for materially different services.

This is a broad, curated directory, not an exhaustive inventory or a live availability feed. Sources were reviewed online on **December 2, 2026**. Every listing links to its evidence. Current provider pages take priority over older directories; directory-only leads remain explicitly unconfirmed. No phone verification, food availability, transport estimates, accessibility facts, or participant research has been invented.

The inventory draws on Hamilton County Public Health / 513Relief, the public library, CPS, the community pantry directory linked by UC, and direct provider pages. See [coverage and conflicts](research/coverage.md) and the complete [machine-readable source catalogue](dist/docs/resource-sources.json). Maintained regional directories and 211 are linked for additional services.

## Features

- Search by organization, neighborhood, ZIP, service or listed food; filter by service and area.
- Combine date/time filters with explicitly published no-ID or accessible-route information. Unknown facts do not satisfy these filters.
- “Scheduled now” uses Cincinnati time and published intervals; it excludes appointment-only and unconfirmed schedules. It does not assert live opening or available food.
- Date-aware monthly rules, holiday exceptions, seasonal shopping cutoffs, and schedule expiry prevent stale weekly schedules from recurring indefinitely.
- Compare up to three resources, inspect eligibility and source links, call providers, and open directions for confirmed addresses.
- Save resources and editable personal plans, customize checklists, export calendar events, print, and undo removal.
- Unknown schedules support contact reminders. Plans never book appointments or reserve food.
- Suggest a correction through a prefilled GitHub issue link, or keep a private issue note on the device.
- Responsive layout, keyboard controls, visible focus states, local persistence, export and deletion. No account, analytics, geolocation or backend database.

Old sample data remains in its separate browser-storage key and is available for export. It is never silently remapped to real providers. Clearing saved data also removes that earlier local data.

## Run locally

Requires Python 3 and Node.js for checks. The site itself has no build step or package dependencies.

```bash
python3 -m http.server 4173 --directory dist
```

Open http://localhost:4173. Run checks with:

```bash
npm run check
npm test
```

Thirty regression tests cover source consistency, date-aware schedules, uncertain facts, search/filter intersections, time zones, validation, storage recovery and calendar exports. Browser walkthroughs are development checks, not human-participant evaluation. The study kit is intentionally blank.

## Maintain and publish

Edit `scripts/build-resources.py`, preserving supporting URLs, source dates and unknown values. Run `python3 scripts/build-resources.py` to regenerate the app catalogue and public JSON. Refresh service schedules at least every 90 days; UC's fall schedule has an earlier cutoff. Do not substitute office or donation hours for food-service hours. See [research/coverage.md](research/coverage.md).

GitHub Actions checks the source and publishes `dist/` to GitHub Pages on pushes to `main`. Hash routes and relative paths support the `/PantryPath/` project path. The report is `project.html`.

Documentation generators:

```bash
python3 scripts/build-docs.py
python3 scripts/design-diagrams.py
python3 scripts/build-demo.py
python3 scripts/package-source.py
```

The video generator uses FFmpeg and DejaVu Sans fonts; `PANTRYPATH_FONT_REGULAR` and `PANTRYPATH_FONT_BOLD` can override font paths. The included three-minute MP4 is a captioned walkthrough assembled from actual interface captures, with no audio. It is not a continuous screen recording.

## Project evidence and AI use

The report explains food insecurity, the design hypothesis, alternatives, interaction decisions, screenshots, technical checks and limitations, and closes with a personal reflection. OpenAI ChatGPT/Codex assisted with research, design, implementation, tests, documentation, browser checks and video assembly. Student review or human usability sessions are not represented as completed without evidence. No measured reduction in hunger is claimed.
