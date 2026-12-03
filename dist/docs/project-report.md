# PantryPath

## Project overview

**UI Project 3 · Aayush Keshari · Individual project**

PantryPath is a publicly hosted, interactive web prototype that helps college students explore food assistance and prepare for a visit. Its central scenario is: “I need groceries this week, don’t have a car, and want to know where I can go and what I need to bring.” The initial geographical context is the University of Cincinnati and nearby neighborhoods.

The completed prototype supports a continuous journey: find relevant food support, compare options, inspect access requirements, save a place, choose a suitable visit time, and manage a personal checklist. It is usable without registration and stores personal plans only in the browser.

**Prototype:** [Open PantryPath](https://pantrypath-aayush.realgiant9.chatgpt.site)

**Scope:** The eight resource listings are fictional examples. This is an interface evaluation artifact, not a live service directory, food-reservation system, or verified referral service.

## Why this problem matters

Reliable access to food is a basic need. A student who is unsure where to obtain groceries may also be juggling classes, employment, transportation, and limited time. An unsuccessful trip can consume time and effort even when assistance exists.

The U.S. Government Accountability Office estimated that 23% of college students, about 3.8 million, experienced food insecurity in 2020. Its report was published in 2024; the statistic describes 2020 rather than the present year. This provides evidence that the underlying problem is significant, but it does not establish how often a particular interface barrier occurs at UC. [Source: GAO-24-107074](https://www.gao.gov/products/gao-24-107074).

The project relates to [UN Sustainable Development Goal 2: Zero Hunger](https://sdgs.un.org/goals/goal2). Its proposed contribution is modest: help a person identify a suitable option and understand the next step. An interface alone cannot supply food, remove eligibility restrictions, expand pantry hours, or solve the financial causes of food insecurity.

## Target users and design hypothesis

The primary audience is college students near UC who want to understand local food-support options. Relevant situational constraints include limited travel time, walking or public transit, an unfamiliar assistance process, missing documents, and a need for step-free access. These constraints informed the design; they were not established through participant interviews in this implementation session.

An illustrative scenario persona is a student with an afternoon class, no car, and a reusable backpack. They need groceries, want a place within walking distance, and want to know whether ID is required. This is a design scenario, not a real participant or a research finding.

**Design hypothesis:** Presenting hours, access requirements, transportation estimates, and preparation steps together will reduce the effort of identifying an appropriate resource and planning a visit. A future participant study can test task completion, misunderstanding, and perceived ease. Reduction in hunger itself has not been measured.

## Design exploration and sketches

Three alternatives were considered and documented alongside implementation. These sketches illustrate the design choices; they are not evidence of earlier participant research.

| Alternative | Strength | Tradeoff | Decision |
| --- | --- | --- | --- |
| Map-first directory | Makes geographic relationships visible | Consumes mobile space; still requires opening markers to see requirements; would need reliable geospatial data | Not selected for this prototype |
| Conversational question flow | Can guide an unfamiliar user one question at a time | Hides alternatives and makes it slower to change several constraints or compare answers | Not selected |
| Search and consistent cards | Keeps options visible; supports rapid filtering and comparisons | Needs a clear hierarchy to avoid information overload | Selected |

![Design alternatives: map, guided questions, and the selected resource-card layout](design-alternatives.svg)

The selected wireframe separates navigation from the task area. The search and filters come before resource cards. Each card uses the same order: service type, neighborhood and distance, name, description, hours, requirements, and actions. Detailed schedules and preparation instructions appear in a dialog. A dedicated visit page keeps the checklist visible after a plan is saved.

![Wireframes for finding food, reviewing a resource, and preparing a visit](wireframes.svg)

The visual direction uses forest green for primary actions, a light neutral canvas, and soft category colors. Supportive copy avoids asking users to justify why they need assistance. Decorative grocery icons distinguish services, while visible text labels carry the meaning. The initial concept was refined after actual desktop and mobile inspection, as recorded in the iteration log below.

## How the interface works

### Find food

The first screen introduces the purpose, then provides a search field and service selector. Search matches names, neighborhoods, service types, and listed foods. Filters combine rather than replace each other: a user can request groceries, no ID requirement, step-free access, and a distance within one mile. Expanded controls add a weekday and arrival time. “Open now” uses Cincinnati time, not the computer’s local time zone. Results can be ordered by distance or alphabetically.

The result count updates immediately. A search with no matches presents a clear explanation and a “Clear all filters” action. Distances and walking times are explicitly illustrative; the product does not request geolocation or promise live travel directions.

![Find food screen](screenshots/01-find.jpg)

![Two matching resources after combining grocery, access, and distance filters](screenshots/02-filters.jpg)

### Compare options

Each resource card includes a comparison checkbox. The comparison tray records up to three selected places. A fourth selection is rejected with an explanatory message. Comparison becomes available after two selections. The dialog uses a table with row and column headers so that the same facts can be scanned across resources. On narrow screens, the table scrolls within its own region.

![Side-by-side resource comparison](screenshots/03-compare.jpg)

### Understand a resource

The detail dialog explains who can visit, what to bring, the kinds of food offered, access conditions, travel estimates, and the arrival process. A full weekly schedule includes closures and, where present, split opening hours. Sample update dates expose the concept of information freshness without pretending that a real provider verified the entry. An older record demonstrates why information may need to be checked again.

The dialog identifies the listing as fictional. Official UC and Freestore Foodbank links are provided separately for real assistance. The sample directory does not invent contact numbers, exact street addresses, testimonials, ratings, or claims of stock availability.

![Resource details and weekly hours](screenshots/04-details.jpg)

### Plan and prepare

“Plan a visit” proposes the next suitable opening and lets the user change the date, time, and optional note. The form rejects past dates, impossible dates, closed times, and duplicate resource/date/time combinations. A valid plan appears in My visits with an initial preparation checklist. The user can add items, remove items, mark them complete, and edit the visit details.

The interface repeatedly distinguishes a personal plan from an appointment or food reservation. Changes persist in the same browser. A calendar export labels the event as a practice visit and specifies the America/New_York time zone. The user can print a plan. Removing a plan or checklist item provides an Undo action.

![Visit plan form](screenshots/05-plan.jpg)

![Error feedback after choosing a closed arrival time](screenshots/06-validation.jpg)

![Saved visit and editable checklist](screenshots/07-checklist.jpg)

### Keep useful resources and manage information

The heart control saves a place. Saved places has a dedicated empty state and a consistent card layout. Removing a saved place can be undone. “Flag outdated information” collects a category and note; in this prototype, it records that issue locally and clearly says that nothing is sent to a provider. Users can export all local data or clear it after a confirmation. There is no server-side moderation queue.

![Saved resources](screenshots/08-saved.jpg)

## Design principles and accessibility

| Principle | Concrete implementation | Intended benefit |
| --- | --- | --- |
| Visibility of system status | Immediate result counts, pressed filter states, saved counts, checklist progress, and confirmations | Make current state and action results visible |
| Recognition over recall | Consistent cards and a comparison table | Reduce the need to remember facts from several resources |
| Progressive disclosure | Optional distance/time controls and resource detail dialogs | Keep the first screen manageable while retaining detail |
| Match with everyday language | “What to bring,” “My visits,” and “No ID needed” | Explain tasks without administrative terminology |
| Error prevention | Opening-hour validation, duplicate prevention, and confirmation before clearing data | Catch mistakes before data is lost or a plan becomes misleading |
| User control and recovery | Clear filters, cancel dialogs, edit plans, and undo removals | Let users correct choices without starting over |
| Consistency | Repeated field order, action styles, spacing, and icon/text pairings | Support scanning and transfer learning between screens |
| Accessibility | Semantic landmarks, labels, native controls, keyboard focus outlines, dialog semantics, live status, reduced-motion styles, and responsive layout | Support varied input methods and reading needs |

Text and icons accompany state colors. Resource-card body text was increased to 16px, with task labels generally at least 14px. Core contrast samples were calculated: white on the primary green button is 7.95:1; main text on the page background is 11.67:1; secondary task text on white is 5.86:1; the hero heading is 9.35:1. These are selected color-pair checks, not a complete WCAG certification.

The responsive design was inspected in a 390px-wide iframe viewport in the browser. No page-level horizontal overflow was observed on the finder or visit screen. The original mobile navigation required sideways scrolling; it was revised to show all four main tabs. Keyboard inspection verified focus entering the dialog and Escape closing it. Full screen-reader, high-zoom, cross-browser, and physical-device audits have not been completed.

![Mobile finder at a 390-pixel viewport](screenshots/10-mobile.jpg)

![Mobile visit checklist at a 390-pixel viewport](screenshots/11-mobile-plan.jpg)

## Implementation

PantryPath uses HTML, CSS, and browser-native JavaScript modules. No account, framework runtime, API key, analytics service, or backend is needed. The static implementation supports inexpensive public hosting and avoids sending personal planning notes to a server.

`data.js` contains the sample resources. `model.js` separates filtering, schedule checks, date handling, persistence validation, and calendar formatting from rendering. `app.js` renders the views and handles interactions. `styles.css` contains desktop/mobile layouts, focus treatment, reduced-motion behavior, and print rules. Hash-based navigation supports browser Back and Forward without server route configuration.

The browser store validates incoming data and ignores invalid resource references. Rendering escapes user-entered note text. A blocked or unavailable local store triggers a message explaining that changes are session-only. Local data is not encrypted and should not contain sensitive information on a shared device. A download is an export, not an automatic cloud backup.

## Testing and evaluation

Evaluation completed in this implementation session consists of executable logic tests and an AI-operated browser walkthrough of the real application. It is not a human usability study. No participant quotes, task timings, satisfaction scores, or impact measurements were fabricated.

**Automated logic suite: 18 tests passed, 0 failed.** Run `npm test` from the source directory to reproduce it. Syntax checks for all three JavaScript modules also passed.

| Test area | Evidence / observed result |
| --- | --- |
| Opening-hour boundaries | Opening time accepted, closing time excluded; lunch closure handled |
| Combined constraints | Type, access, distance, weekday, and time filters intersect correctly |
| Search and sorting | Case/whitespace-tolerant search; numeric distance and alphabetical ordering |
| Empty results | Unmatched search returns an empty list and the browser shows a recovery action |
| Local time | UTC date boundary and daylight-saving season converted to Cincinnati time |
| Visit validation | Past dates, impossible dates, malformed times, and closed hours rejected |
| Next opening | Closed days and year boundaries handled |
| Persistence | Malformed JSON safely defaults; valid checklist completion retained |
| Calendar | Practice label, timezone field, escaping, and calendar structure verified |

| Browser task | Actual observation |
| --- | --- |
| Search “Clifton” | One matching resource displayed |
| Search an unmatched string | Zero results and a clear-filters recovery action displayed |
| Groceries + no ID + step-free + within one mile | Clifton Community Pantry and Corryville Weekend Pantry displayed |
| Compare those two resources | Side-by-side requirements and schedule table opened |
| Attempt a fourth comparison | Selection stayed at three; the interface explained the limit |
| Inspect details | Requirements, access description, schedule, and fictional-data note rendered |
| Attempt arrival at 11 pm | Form rejected the time and displayed the resource’s opening interval |
| Save a valid plan | My visits showed the selected resource, date, and note |
| Add and complete checklist items | Progress changed to 1 of 4; added item appeared |
| Reload | Plan, note, checklist item, and completion state remained |
| Save a place | Saved places showed the selected resource |
| Edit and remove a plan | Arrival time changed to 1 pm; deleting showed the empty state; Undo restored it |
| Export calendar / local data | Both actions produced browser downloads |
| Flag outdated information | Confirmation stated that the note was local and no provider was contacted |
| Keyboard dialog | Focus moved inside; Escape closed the dialog |
| 390px responsive views | Finder and visit page had 390px client/scroll widths; no page overflow observed |

The evidence supports that the tested interactions work in the inspected environment. It does not demonstrate that people will find the interface easy, that provider information is accurate, or that the app reduces food insecurity.

## Iteration log

| Stage | Observation | Change | Verification |
| --- | --- | --- | --- |
| Core implementation | Resource and plan behavior needed edge-case coverage | Separated the domain helpers and added schedule, filter, persistence, and calendar tests | All 18 tests passed |
| Desktop inspection | Several card descriptions and task labels were too small | Increased body copy and task-label sizes; strengthened secondary text colors | Inspected the updated resource/detail captures and calculated key contrast pairs |
| Mobile inspection | Horizontal navigation hid later tabs | Replaced the mobile navigation strip with four visible columns | Re-inspected the 390px preview |
| Planning walkthrough | Closed times could create unsuccessful journeys without validation | Kept interval validation and explicit opening-hours error feedback | A real 11 pm form submission was rejected; a noon plan saved |
| Transparency review | Fictional support listings could be mistaken for real referrals | Added sample-data labeling, personal-plan wording, local-report feedback, and separate official links | Verified visible labels and report confirmation |

## Participant study prepared for follow-up

A small study with three to five classmates would test whether users can complete the intended journey. It has **not** been conducted. The supplied [study protocol and blank recording sheet](usability-study.md) include fictional task scenarios, consent language, anonymous note fields, ease ratings, and questions about the difference between a plan and a reservation.

The study should measure completion without assistance, points of confusion, and whether participants understand the data limitations. After real sessions, document the observed problems, revise the interface, and repeat affected tasks. Avoid asking classmates to disclose their own food insecurity or eligibility information.

## Data provenance and limitations

All eight directory records were authored as believable interaction examples: Campus Cupboard, Clifton Community Pantry, Corryville Weekend Pantry, Avondale Fresh Table, Walnut Hills Neighborhood Kitchen, Northside Sharing Shelf, West End Choice Market, and Over-the-Rhine Community Supper. Any resemblance to a real service is incidental. Real neighborhood names provide context; all provider details and update dates remain sample data.

The sample data covers different opening days, split hours, ID requirements, access barriers, food types, and record ages to exercise the interface. It is not presented as scraped or verified information. There are no actual pantry integrations, live inventory checks, appointments, delivered issue reports, or travel routes. A deployable real directory would need provider consent, verified records, a maintenance workflow, current accessibility details, privacy controls, and collaboration with people who use food assistance.

Official UC and Freestore links are separate, outbound referrals. Visitors should consult those providers for current service information. The prototype does not determine benefit eligibility or provide dietary safety advice.

## AI usage disclosure and authorship

Aayush Keshari is the individual student project owner; there are no student teammates. OpenAI ChatGPT/Codex provided extensive assistance: developing the PantryPath concept, researching the cited background, writing the HTML/CSS/JavaScript, creating fictional sample data and design illustrations, writing tests, operating the browser for checks and screenshots, drafting documentation, and assembling the captioned demo video.

The AI-generated code was checked through the automated suite and the browser interactions described above. Those checks are actual development evidence, not an assertion of independent student testing. The student’s own review, code changes, live presentation, and any participant sessions have not been documented in this session. Before submission, the student should inspect the implementation, be able to explain it, and update this disclosure with the work they actually perform. The assignment’s previous-project template was not supplied; this report covers the requested problem, interface, screenshots, video, evaluation, and AI-use categories without claiming to reproduce unknown headings.

The demo uses actual browser captures of the working prototype, assembled into a captioned walkthrough. It does not show human participants or fabricated outcomes. The script is available for an optional student-recorded narration.

## Rubric and requirement checklist

| Requirement | Project evidence | Status |
| --- | --- | --- |
| Select and articulate a significant problem | Food-insecurity explanation, historical GAO evidence, SDG 2 connection | Included |
| Explain potential impact of the UI | Specific information and preparation barriers, testable hypothesis, limits on impact claims | Included |
| Develop an interactive prototype | Search, filtering, comparison, details, saved places, plans, checklists, exports | Implemented |
| Serve it publicly on the web | Live prototype link at the start of the report | Public deployment verified at delivery |
| Showcase interesting features | Complete find–compare–plan journey and error/recovery states | Included |
| Apply usability principles | Principle mapping, responsive views, keyboard and contrast checks | Included; accessibility audit is partial |
| Document with text and screenshots | Walkthrough and captured desktop/mobile screens | Included |
| Include a demo video | Captioned video and transcript | Included |
| Disclose AI use | Explicit description of AI assistance and unperformed student/participant work | Included |
| Use the exact prior-project format | No prior template was supplied | Requires comparison with the instructor’s earlier template |
| Conduct the suggested 3–5-person study | Protocol and blank notes sheet | Prepared; real participant sessions remain to be done |

## Sources

1. U.S. Government Accountability Office. *Supplemental Nutrition Assistance Program: Estimated Eligibility and Receipt among Food Insecure College Students.* GAO-24-107074, 2024, using 2020 data. https://www.gao.gov/products/gao-24-107074
2. United Nations. *Sustainable Development Goal 2.* https://sdgs.un.org/goals/goal2
3. University of Cincinnati. *Bearcats Pantry and Resource Center.* Official assistance link only; its data was not copied into the fictional directory. https://www.uc.edu/bcp.html
4. Freestore Foodbank. Official assistance link only. https://freestorefoodbank.org/
