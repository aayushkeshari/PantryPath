# PantryPath

A responsive food-support finder and personal visit planner for college students around the University of Cincinnati.

**UI Project 3 · Aayush Keshari · Individual project**

Live prototype: https://aayushkeshari.github.io/PantryPath/

Documentation: https://aayushkeshari.github.io/PantryPath/project.html

[Project report](https://aayushkeshari.github.io/PantryPath/project.html) · [Demo video](https://aayushkeshari.github.io/PantryPath/docs/demo.mp4) · [Narration script](https://aayushkeshari.github.io/PantryPath/docs/demo-transcript.md) · [Study kit](https://aayushkeshari.github.io/PantryPath/docs/usability-study.md) · [Source download](https://aayushkeshari.github.io/PantryPath/docs/PantryPath-source.zip)

![PantryPath desktop interface](dist/docs/screenshots/01-find.jpg)

## Problem

Food insecurity can interrupt a student's daily life and ability to study. GAO's 2024 report estimates that 23% of college students (3.8 million) experienced food insecurity in 2020. PantryPath explores one limited part of this problem: reducing the work of finding an appropriate resource and preparing for a visit. It connects to UN Sustainable Development Goal 2, Zero Hunger.

## Implemented experience

- Search by name, neighborhood, food, or service type.
- Combine distance, weekday, arrival time, open-now, no-ID, step-free, and vegetarian filters.
- Sort by proximity to UC or name, with visible result counts and an empty-state recovery action.
- Compare up to three resources in an accessible table.
- Read each resource's requirements, access information, arrival process, weekly schedule, and sample update date.
- Save and unsave resources with undo.
- Create, edit, remove, and restore personal visit plans.
- Reject past dates, invalid dates, times outside opening hours, and duplicate plans.
- Customize persistent checklists and notes; export a calendar event or print a plan.
- Record local issue notes, export local data, and clear it with an explicit confirmation.
- Use the application without an account. Local changes persist only in that browser.

## Data and limitations

All eight directory listings are **fictional sample resources**. Neighborhood names are real, but providers, schedules, requirements, update dates, distances, and travel times are scenario data. The interface identifies this and links separately to official UC Bearcats Pantry and Freestore Foodbank websites. No fictional phone numbers, street addresses, endorsements, ratings, testimonials, live availability, or provider verification claims are used.

Plans do not book appointments or reserve food. Reports are saved locally, not transmitted. There is no account system, server database, real-time provider feed, or live directions. Do not use these listings to travel to a real service. See the documentation for the evaluation scope and AI disclosure.

## Run locally

No package installation or API key is required. Serve `dist/` with any static web server, for example:

```sh
python3 -m http.server 8080 --directory dist
```

Open http://localhost:8080. Opening `index.html` directly as a file may block JavaScript modules; use a web server.

## Check

Node.js with the built-in test runner is required for tests; there are no npm dependencies.

```sh
npm run check
npm test
```

18 logic tests cover filtering, schedule boundaries, split hours, time-zone conversion, invalid dates, next available visits, storage normalization, and calendar export. The report records the actual browser checks separately. No participant study has been performed.

## Project files

| Path | Purpose |
| --- | --- |
| `dist/index.html` | Application entry point |
| `dist/app.js` | UI rendering, navigation, forms, and interaction handlers |
| `dist/model.js` | Pure filtering, scheduling, persistence normalization, and calendar helpers |
| `dist/data.js` | Fictional sample resources and separate official assistance links |
| `dist/styles.css` | Responsive layout, visual design, focus states, reduced motion, print styles |
| `dist/project.html` | Public project report, screenshots, video, and downloads |
| `dist/docs/project-report.md` | Portable report source |
| `dist/docs/demo.mp4` | Captioned walkthrough from actual browser captures |
| `dist/docs/demo-transcript.md` | Video transcript and presentation script |
| `dist/docs/usability-study.md` | Unfilled protocol for a real participant study |
| `dist/docs/screenshots/` | Captures of the working interface |
| `tests/model.test.mjs` | Executable automated tests |

## Deployment

GitHub Pages publishes the contents of `dist/` at `https://aayushkeshari.github.io/PantryPath/`. The documentation, screenshots, demo video, transcript, study kit, and source download are served from the same site. Relative asset paths and hash navigation support the `/PantryPath/` project path without a build step or route fallback. The documentation entry point is `project.html`.

## GitHub automation

The `Project checks` workflow runs JavaScript syntax checks and the 18 logic tests on pushes and pull requests. The `Publish PantryPath` workflow validates and deploys `dist/` to GitHub Pages when `main` is updated. In repository Settings → Pages, select **GitHub Actions** as the build source before running the deployment workflow. These workflows require no application secrets or API keys.

## Rebuild documentation and media

The existing documentation and video are included; rebuilding is optional. With Python 3, run `python3 scripts/build-docs.py` to render the report, `python3 scripts/design-diagrams.py` to recreate the design SVGs, and `python3 scripts/package-source.py` to regenerate the source download. The video generator additionally requires FFmpeg and DejaVu Sans fonts. Override font paths with `PANTRYPATH_FONT_REGULAR` and `PANTRYPATH_FONT_BOLD` if needed, then run `python3 scripts/build-demo.py`.

## AI use

OpenAI ChatGPT/Codex assisted with concept development, interface design, sample-data creation, implementation, automated tests, browser walkthroughs, screenshots, documentation, and demo-video assembly. The named student has not yet independently reviewed or tested the generated deliverables in this recorded workflow. The final student submission should describe their actual review and modifications without claiming unperformed work. No human participant feedback or impact measurements were invented.

## Sources

- U.S. GAO, GAO-24-107074 (2024), reporting 2020 data: https://www.gao.gov/products/gao-24-107074
- UN Sustainable Development Goal 2: https://sdgs.un.org/goals/goal2
- UC Bearcats Pantry and Resource Center: https://www.uc.edu/bcp.html
- Freestore Foodbank: https://freestorefoodbank.org/
