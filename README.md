# ELIF OS 3.0

A mobile-first personal operating system for study, routines, health-adjacent daily logs, money, meals, projects, and journaling.

ELIF OS keeps its established dark editorial identity and uses a local-first architecture. The interface is designed to remain useful without a separate AI service: records are stored in the app, while ChatGPT can review exported or shared logs and provide periodic recommendations.

## Core systems
- Goal → Project → Task execution and progress
- Habit tracking and consistency history
- Study sessions, study planning, and study history
- Calendar view combining classes, tasks, habits, study, workouts, sleep, water, meals, journal entries, and events
- Glow-up routines and daily body logs
- Wallet and transaction tracking
- Meal planning, pantry, and shopping list
- Journal entries with mood and prompts, retained as a browsable personal archive
- Local-first menstrual cycle tracking with period-start history, daily mood/energy/flow/symptom check-ins, calendar integration, and clearly labeled phase estimates
- Memory / pattern summaries based on recorded activity
- Optional Supabase authentication and cloud sync

## 3.0 interface update
- Refined responsive spacing and mobile touch targets
- Smoother modal, toast, and navigation transitions
- Clear keyboard focus states and improved form focus styling
- Reduced-motion support for accessibility
- Mobile-friendly bottom-sheet modal presentation
- Asset cache version refreshed to avoid stale interface files

## Cycle tracking
Cycle records are stored locally in the browser under a separate ELIF OS data key. Estimates use logged period start dates and a configurable average cycle length; they do not confirm ovulation and are not intended for contraception or diagnosis. Export a full app backup before clearing site data or changing devices.

## Data and privacy
Most app records are stored locally in the browser on the device where they were entered. Clearing browser/site data can remove local records. Use the app's available export/backup controls before changing devices or clearing website data. Optional Supabase sync can be configured for cross-device persistence.

The browser uses only a Supabase publishable/anon key; never place a service-role key in client-side code. Row-level security must be enabled for user data.

## Automation limitation
Browser/PWA automation is reliable while ELIF OS is open (and on launch). iOS does not guarantee arbitrary JavaScript execution in a closed PWA, so ELIF OS does not claim to run arbitrary background jobs while fully closed. Notifications depend on browser and device support.

## Hosting
ELIF OS is a static web app and can be hosted on GitHub Pages or Cloudflare Pages.
