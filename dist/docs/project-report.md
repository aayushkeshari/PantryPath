# PantryPath

## Project overview

**UI Project 3 · Aayush Keshari · Individual project**

PantryPath helps students and neighbors find food and community support across Cincinnati, compare requirements, and prepare a personal visit or contact plan. Aayush is working alone, as discussed with the instructor after class. The central scenario is: “I need groceries this week, don’t have a car, and want to know where I can go and what I need to bring.”

The working interface covers search, combined filters, comparison, source inspection, provider contact and directions, saved resources, date validation and editable checklists. No account is required. Personal information remains in browser storage.

**Public prototype:** [Open PantryPath](https://aayushkeshari.github.io/PantryPath/). **Repository:** [Source and revision history](https://github.com/aayushkeshari/PantryPath).

The original eight sample listings have been replaced by **116 sourced resource and program records**. These include food pantries, soup kitchens, community meals, mobile distributions, home-delivered meals, community freezers, community support and regional directories. Some providers have separate records for distinct services. Coverage concentrates on Cincinnati and Hamilton County, with selected nearby programs; it is not a claim to include every service or confirm live availability.

## Why this problem matters

Food is a basic need. Students may be balancing classes, work, transport and limited money while trying to find assistance. Information scattered across different websites can make it harder to understand where to go, whether a service fits, and what to bring. A wasted trip can cost time and effort even when food support exists.

The U.S. Government Accountability Office estimated that 23% of college students, about 3.8 million, experienced food insecurity in 2020. Its report was published in 2024: this is historical evidence, not a current Cincinnati prevalence estimate. [GAO-24-107074](https://www.gao.gov/products/gao-24-107074).

The project connects to [UN Sustainable Development Goal 2: Zero Hunger](https://sdgs.un.org/goals/goal2). Its proposed contribution is to reduce the effort of finding suitable assistance. An interface cannot create food supplies, remove eligibility restrictions or solve the financial causes of food insecurity. No reduction in hunger has been measured.

## Target users and design hypothesis

The original audience is UC students; the real-resource expansion also serves Cincinnati neighbors. Constraints include no car, unfamiliar support processes, limited time, missing documents and mobility needs. These are design scenarios, not findings from interviews conducted for this project.

**Design hypothesis:** Presenting requirements, actual source links, published hours and preparation steps together will help people identify appropriate options and understand their next step. A future study can measure task completion, misunderstanding and perceived ease. The interface shows unknown information honestly rather than interpreting a missing requirement as “not required.”

Directions open the listed address in an external map, where the user can choose an origin and transport mode. The project does not invent walking distances, bus routes or travel times.

## Design exploration and sketches

Three alternatives were documented alongside implementation. These sketches explain design choices; they are not evidence of earlier participant research.

| Alternative | Benefit | Tradeoff | Decision |
| --- | --- | --- | --- |
| Map-first directory | Shows geographic relationships | Requires reliable geospatial data; markers hide access requirements | Offer external directions from real addresses |
| Guided question flow | Provides one decision at a time | Makes revisiting constraints and comparing alternatives harder | Keep clear guidance alongside direct controls |
| Search and consistent cards | Makes options and differences visible | Needs careful hierarchy as the directory grows | Selected; show 18 cards at a time with a load-more control |

![Design alternatives: map, guided questions, and the selected resource-card layout](design-alternatives.svg)

The selected layout separates navigation from the current task. Search and filters precede consistent resource cards. Detail dialogs reveal eligibility, contact links, source provenance and upcoming service dates. A separate visit page keeps preparation checklists together.

![Wireframes for finding food, reviewing a resource, and preparing a visit](wireframes.svg)

Forest green marks primary actions against a light neutral canvas. Soft category colors and grocery illustrations support recognition; text labels carry meaning. Supportive language avoids asking people to justify needing assistance.

## How the interface works

### Find and filter

Search matches organization names, neighborhoods, ZIP codes, services and listed foods. Multiple search words can match different fields. Six service categories separate groceries, prepared meals, distributions, delivery, community support and referral directories. Filters intersect. “No ID required” and “Accessible route listed” include only records with explicit supporting information.

![The real-resource directory with service filters and source-linked cards](screenshots/01-find.jpg)

The optional area and visit-date controls use actual dates. Monthly rules, last-weekday schedules, seasonal shopping cutoffs and published holiday exceptions are applied. “Scheduled now” uses Cincinnati time and excludes appointment-only or unconfirmed listings. It means a published interval includes this time; it does not confirm opening, stock or admission. Missing intervals are excluded from time filters. Schedules expire from time matching after their review window.

![Combined filters narrow the list using explicitly published information](screenshots/02-filters.jpg)

### Compare and confirm

Select two or three resources to see addresses, audience, documents, accessible routes, appointment rules, current-day published hours and source level together. This supports recognition instead of remembering details across screens.

![Comparison shows real requirements and makes unknown information visible](screenshots/03-compare.jpg)

A resource detail dialog contains phone or email links where sourced, its provider or directory page, external directions for an unambiguous address, eligibility, preparation instructions, access information, and source links with review dates. Directory-only leads have a prominent confirmation notice. Phone-only services and partner networks do not receive misleading pickup directions.

![CAIN details show provider contact, access instructions and original sources](screenshots/04-details.jpg)

### Plan and prepare

A plan is a personal reminder. It does not contact the provider, book an appointment or reserve food. Complete published intervals support an opening-time suggestion. Unknown hours and appointment-only services require confirmation. Users can choose a reminder time, add notes and edit their checklist.

![The personal-plan form explains confirmation and appointment limits](screenshots/05-plan.jpg)

Invalid dates, past times and times outside a complete published schedule produce actionable feedback. A known closure is different from an unknown schedule: unknown hours permit a contact reminder, clearly described as unconfirmed. Duplicate plans for the same provider, date and time are rejected.

![An arrival outside published service hours produces a specific correction message](screenshots/06-validation.jpg)

My visits supports checklist completion, adding/removing tasks, notes, time editing, calendar export, printing and undoing removal. Saved places provides a reusable shortlist. Both persist in the current browser.

![The saved plan contains editable preparation steps and progress](screenshots/07-checklist.jpg)

![Saved places retains real resources for later review](screenshots/08-saved.jpg)

### Guidance and corrections

The guide links to 211, Freestore Foodbank's regional map, Hamilton County, the library, CPS and upcoming distributions. These maintained resources extend the catalogue's coverage. Each listing can open a prefilled GitHub correction form; the user submits it themselves. A separate private issue note remains local and is not sent anywhere.

![Guidance provides broader directories and explains data limitations](screenshots/09-help.jpg)

## Design principles and accessibility

| Principle | Implementation | Purpose |
| --- | --- | --- |
| Clear hierarchy | Search, filters, summary and repeated cards | Make the next action easy to locate |
| Visibility of status | Result counts, filter states, save counts, checklist progress and confirmations | Explain what changed |
| Recognition over recall | Consistent cards and comparison rows | Reduce memory demands |
| Progressive disclosure | Optional date filters and detail dialogs | Keep the initial view manageable |
| Error prevention | Date-aware validation, explicit unknowns and appointment notices | Avoid unsupported assumptions about a visit |
| User control | Reset, editable plans, undo, export and deletion | Support correction and recovery |
| Accessible interaction | Semantic headings, labeled form controls, native dialogs, focus styles, keyboard controls and reduced-motion CSS | Support multiple ways of using the interface |
| Transparency | Original sources, source dates and clear local-note wording | Make information and action limits visible |

At a 390-pixel viewport, the layout uses one column and keeps the four main navigation tabs available. Comparison tables scroll within their container. Desktop and mobile browser inspection are development checks; a comprehensive screen-reader or WCAG audit has not been completed.

![The directory at a 390-pixel mobile viewport](screenshots/10-mobile.jpg)

![A visit checklist at a 390-pixel mobile viewport](screenshots/11-mobile-plan.jpg)

## Data provenance and limitations

**Sources reviewed online: December 2, 2026.** Every record includes source URLs and this review date. “Reviewed online” does not mean the organization verified the information by telephone. Directory-only leads keep unknown hours, documents and accessibility fields instead of invented values.

The initial inventory uses Hamilton County Public Health's [Food Pantries & Meals by ZIP Code](https://513relief.org/wp-content/uploads/2025/11/Food-Pantries-by-Zip-Code_-003.pdf), dated October 30, 2025. Additional leads come from the [public library guide](https://chpl.org/services/community-resources-guide/), [CPS food resources](https://www.cps-k12.org/our-community/food-resources), and the [community pantry directory linked by UC](https://www.ourcommunityresources.org/food-pantries). Direct provider websites take priority when they disagree with older directories.

**Full evidence:** [Download the source catalogue](resource-sources.json). **Research decisions:** [Coverage and conflict log](https://github.com/aayushkeshari/PantryPath/blob/main/research/coverage.md).

Examples of corrections include The Caring Place's Montgomery Road address, SEM's Beechmont address and appointment requirement, LIFE's current Loveland Madeira Road address, and Tikkun Farm's Hilltop Plaza line-number process. UC's current and legacy pages disagree about Thursday opening, so the later opening is used and the conflict is shown. Its December special hours and winter closure are represented separately. CAIN's last-admission cutoff is distinguished from closing time. La Soupe is a partner network rather than a walk-in free-food site. The fourth Cincy Freeze & Feed site at Winton Hills is included from the current program list.

Twenty-seven records have complete published interval schedules suitable for date filtering. Others have incomplete, varying, appointment-based or unconfirmed hours. A meal start time without an end time is not converted into a made-up interval. Monthly recurrences do not become every-week service. Office, donation and retail hours are not treated as food distribution hours. Known exceptions cannot account for every holiday, weather closure or capacity limit.

There is no live feed, stock information, guaranteed food availability, automatic eligibility decision or verified transport estimate. Food items vary. People should check the original source and contact the provider before travelling. Regional directories and 211 can identify options beyond this catalogue.

The sample directory was replaced with a new browser-storage version. Old sample plans are kept separately for export and are never reassigned to real organizations. New plans, saved resources and private issue notes remain local. Clearing saved data removes both the current data and any earlier sample data. External provider and map links follow those sites' privacy practices.

## Implementation and development evaluation

The application uses static HTML, CSS and JavaScript modules, with no runtime package dependencies. Hash navigation and relative assets allow GitHub Pages hosting under the repository path. The catalogue is reproducibly generated from a Python source file into JavaScript and public JSON. GitHub Actions runs checks before deployment.

**Automated checks:** JavaScript syntax checking and 30 passing regression tests. These cover catalogue provenance and consistency; valid intervals; inclusive opening and exclusive cutoff boundaries; split schedules; last-Friday/Saturday rules; third-Thursday closures; seasonal exclusions; holiday exceptions; expiry; unknown versus closed states; strict access filters; multiword search; appointment exclusion; source sorting; Cincinnati time zones; date validation; next visits; storage recovery; and calendar content.

**Browser checks:** Search/filter recovery, comparisons, source/contact/directions links, plan error feedback, saving and editing a checklist, persistence across reload, saved resources, and mobile layout were exercised during development. Screenshots in this report and the video show actual interface states. These checks establish observed implementation behavior, not participant usability or real-world food access outcomes.

| Iteration | Observed issue or new requirement | Change |
| --- | --- | --- |
| Initial interface | Four main mobile tabs did not all remain available | Revised compact navigation |
| Local persistence | Storage can be unavailable or corrupted | Safe normalization and session-only feedback |
| Real-resource expansion | Invented distances, dietary assumptions and weekly demo schedules could not support actual services | Replaced sample records with sourced facts, unknown states, source links and external directions |
| Source review | Provider pages and older directories disagree | Prefer provider facts, expose remaining conflicts and retain provenance |
| Scheduling | Monthly dates, closures, appointments and last-admission rules need distinct treatment | Added date-aware rules, expiry, confirmation reminders and regression tests |
| Coverage | Large result sets and rotating services require clearer navigation | Added pagination, six service categories, ZIP/area search and maintained regional links |

## Participant evaluation plan

**No human participant sessions or outcomes have been recorded.** A ready-to-use [study kit](usability-study.md) includes tasks, consent wording, anonymous observation tables and closing questions. Invite three to five classmates, avoid asking about their personal food insecurity, and ask them to think aloud as they find a resource, inspect a source, compare requirements, save a plan and distinguish unknown from closed hours.

Record actual completion, confusion, hints and feedback. Revise the interface from observations and repeat affected tasks. A small convenience sample can identify usability issues; it cannot establish reduced hunger. Do not replace missing evidence with invented participant quotes or success rates.

## Demo and deliverables

The [three-minute video](demo.mp4) uses actual screenshots of the working interface, with burned-in captions and a matching [caption file](demo.vtt). It is a guided capture-based walkthrough, not a continuous recording. It has no audio; the [transcript and narration script](demo-transcript.md) can support a student-recorded voiceover.

The public site includes the prototype, this report, screenshots, design diagrams, video, transcript, study kit, source catalogue and [source download](PantryPath-source.zip). The repository contains source, tests, generation scripts, research notes and the deployment workflow.

## Reflection

Working on PantryPath made food insecurity feel much closer to home. As a student at UC, I kept thinking about how someone could sit beside me in class, work through the same assignments, and still be unsure where their next meal would come from. That possibility is difficult to sit with. No one should have to carry that worry alone or feel ashamed of needing help.

Replacing the example listings with real Cincinnati resources gave this project a different weight. Behind each address is a place someone might turn to on a difficult day. An unclear requirement or an outdated schedule could mean a wasted bus ride, a closed door, and the disappointment of having to start again. Thinking about that helped me understand why small interface decisions matter. Clear information, welcoming language, and an understandable next step can show respect for someone who may already be exhausted.

I wanted PantryPath to be a place where someone could look for support without feeling judged or having to explain their circumstances. There is still more work to do, especially in keeping information current and learning from the people who would use it. My hope is that it can make finding help feel a little less overwhelming. If it helps someone find a meal and face the next day with one less worry, that would give this project meaning far beyond a grade.
