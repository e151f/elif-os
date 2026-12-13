# ELIF OS 3.0 — Foundation Plan

## Product boundary
ELIF OS remains a personal, mobile-first PWA and private archive. ChatGPT is the reasoning/analysis layer used in conversation; ELIF OS does not embed a second AI model or require an AI API key.

## Non-negotiable constraints
- Preserve ELIF OS identity, existing user data, and the user's preferred dark/editorial visual direction.
- Do not reintroduce JoshyOS assets, themes, banners, names, or components.
- Keep the app usable on iPad and iPhone without a laptop.
- Do not replace the current stack solely for visual polish.
- Never silently delete or overwrite existing local or cloud data.

## 3.0 product areas
1. Dashboard: today's agenda, deadlines, next class, focus, quick logging, and gentle overview.
2. Planner: calendar, classes, tasks, deadlines, projects, routines, and weekly review.
3. Daily log: dated entries for journal, mood, meals, movement/workouts, study, sleep, water, and notable events.
4. Archive: searchable/filterable timeline with date, category, and keyword filters; each day opens as a readable daily recap.
5. Habits & routines: flexible schedules, completion history, streaks that do not punish missed days, and weekly consistency.
6. Cycle & body: optional cycle dates and symptoms; estimates must be explicitly labelled estimates, avoid medical claims, and never infer or diagnose conditions.
7. Insights: deterministic summaries from recorded data (e.g. study minutes, workout frequency, habit consistency); conversational recommendations remain in ChatGPT.
8. Settings & data: export/import, cloud sync status, backup, privacy, and diagnostics.

## Data architecture principles
- One canonical state/data layer and one schema versioning/migration path.
- All dated records use a consistent local-date representation and stable IDs.
- Journal, meals, study sessions, workouts, habits, sleep, water, cycle logs, and calendar events are separate typed records but share a common date/timestamp convention.
- Calendar is a projection of source records, not a second copy of them.
- No seeded personal-looking demo tasks or habits in a real user workspace. Empty states should be genuinely empty and clearly guide first use.
- Local-first behavior remains available offline; cloud sync must be explicit, observable, and conflict-aware.
- Export/restore must be tested before removing or migrating any legacy key.

## Reliability and accessibility
- Remove startup-time blanket cache deletion and use a deliberate versioned asset cache strategy.
- Avoid duplicate global event listeners and multiple competing render owners.
- Add a diagnostics view for startup errors, storage health, sync status, and schema version.
- Respect reduced-motion preferences; use short, subtle transitions for dialogs and navigation.
- Ensure keyboard focus, escape-to-close, focus return, labels, and touch targets.
- Add defensive input validation and safe text rendering.

## Visual direction
Keep the existing dark, restrained ELIF OS identity: near-black surfaces, muted burgundy separators, soft rose accents, editorial serif headings, readable sans-serif body text, and restrained mono metadata. Improve hierarchy, spacing, responsive behavior, controls, empty states, and modal motion. Avoid glassmorphism-heavy, glossy gradients, excessive blur, and decorative AI styling.

## Safe implementation sequence
### Phase 0 — Baseline and safety
- Inspect current modules, storage keys, cloud-sync code, PWA setup, and deployed behavior.
- Add a version-control branch and preserve the current main branch.
- Record a baseline inventory of storage keys and legacy modules.
- Verify export/restore and create a migration test fixture before data changes.

### Phase 1 — Reliability
- Consolidate state access behind one data layer.
- Add schema migrations that preserve all legacy keys until verified.
- Make journal and other logs use the canonical data store.
- Make calendar read from canonical records.
- Fix boot/cache/service-worker lifecycle and remove duplicate event ownership.
- Add smoke tests for startup, CRUD, reload persistence, offline launch, and migration.

### Phase 2 — UX and visual system
- Establish design tokens and reusable buttons, fields, cards, badges, dialogs, toasts, and empty states.
- Improve mobile/iPad navigation and responsive layouts.
- Add accessible, reduced-motion-aware modal and page transitions.
- Keep current ELIF OS image assets only; audit every referenced image path.

### Phase 3 — Daily use and archive
- Add quick log flows and a complete day view.
- Add archive search and filters.
- Ensure all logs appear in calendar/day views without duplicated storage.
- Add weekly/monthly summaries based only on recorded data.

### Phase 4 — Planner and cycle tracking
- Improve deadlines, recurring tasks, class timetable, routines, and weekly review.
- Add optional cycle logging and cautious phase estimates with transparent uncertainty.
- Keep recommendations as exported/contextual data for ChatGPT rather than an embedded AI.

### Phase 5 — Release
- Test on iPhone and iPad layouts, offline/reload, data export/restore, cloud sync, and migration.
- Publish only after acceptance checks pass; do not overwrite main or production during development.

## Current baseline findings (initial inspection)
- Repository: e151f/elif-os; default branch: main.
- README identifies the project as ELIF OS v1.4 and describes a static-site PWA with local-first state and optional Supabase sync.
- The current entry point is a plain HTML file loading many independent JavaScript modules and CSS files.
- core.js defines a canonical-looking `elif-os-v2-state` store and schema version 4, while app.js also contains its own state initialization and seed behavior.
- journal-enhancement.js uses a separate `elif-os-journal-v2` key, while calendar-enhancement.js reads both the main state and separate journal/meal keys. This creates a risk of fragmented records.
- boot.js unregisters all service workers and deletes all Cache Storage entries at startup; this conflicts with a deliberate PWA cache lifecycle.
- The app currently includes demo seed content in app.js, which should not be silently mixed with a real user's workspace.
- The current manifest has no icons and uses a light theme color that does not match the dark app shell.
- A repository code search for JoshyOS/Joshy returned no indexed matches; this is not proof that every binary asset or historical workflow is clean. Audit image references and deployment workflows before release.

## Branch
Development branch: `elifos-v3-foundation`.
