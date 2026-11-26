# Vestibular Demo

A working prototype of a symptom-tracking app for people with vestibular disorders, built as a one-week demo in February 2026.

Vestibular conditions cause dizziness, balance problems and sensitivity to busy visuals. They are hard to manage partly because the pattern is hard to see: what makes a day worse, whether sleep or screen time matters, and how to describe all of it to a clinician. This prototype lets a person do a short daily check-in, see their own trends over time, and get a short, cautious wellness suggestion written by an AI model. A second side of the app shows what a clinician might see across several patients.

This is a prototype and not a medical product. It does not diagnose, prescribe or replace professional advice, and it is not intended for clinical use. The clinician side runs on made-up patients, and there are no accounts or real patient data anywhere in it.

## What it does

**Daily check-in (`/checkin`).** A three-step form. The first step rates dizziness, visual sensitivity and anxiety on a 0 to 10 scale. The second picks triggers from a list of twelve, such as headaches, diet, sleep, weather, motion, stress and driving. The third takes optional sleep hours, screen time in minutes and free-text notes.

**AI coach (`/coach`).** After a check-in, the app asks Anthropic's Claude Sonnet 4.5 for a short response in four parts: current state, what might be contributing, one small experiment to try, and a safety note. The prompt tells the model not to diagnose, prescribe or give medical advice and to suggest discussing changes with a clinician. Two things happen before and around the model call. A simple rule check skips the model entirely and shows an urgent-care message if all three ratings are 9 or higher, or if the notes mention things like not being able to walk, passing out, severe headache, numbness or chest pain. If the model call fails or returns something unusable, a generic fallback message is shown instead.

**Personal dashboard (`/dashboard`).** Built from the check-ins saved in your browser. It shows a line chart of the three ratings over time, whether each one is improving, stable or worsening based on your last three check-ins against the three before, your five most frequent triggers, and a consecutive-day streak.

**Clinician view (`/clinician`).** A demo of a patient list with five hardcoded patients, summary counts, and a risk level for each. Each patient page has averages, top triggers, recent notes, a symptom chart and an Export Report button that downloads a plain-text summary. All of this is sample data.

**About page (`/about`).** The background to the project and the safety approach.

## How it works

It is a Next.js App Router app written in TypeScript. There is no database. Check-ins and the latest coach response are stored in the browser's `localStorage`, so data stays on the device and disappears if the browser data is cleared. The only server code is one route, `POST /api/coach/generate`, which holds the system prompt, applies the red-flag check and calls the Anthropic API. The API key is read on the server and is never sent to the browser.

### Tech stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4 with shadcn/ui components built on Radix
- Recharts for charts, date-fns for dates, lucide-react for icons
- `@anthropic-ai/sdk` with Claude Sonnet 4.5

### Project structure

```
src/
  app/
    page.tsx                    Landing page
    about/                      About page
    checkin/                    Three-step check-in form
    coach/                      AI coach response
    dashboard/                  Personal trends and triggers
    clinician/                  Demo patient list
    clinician/patients/[id]/    Demo patient detail and report export
    api/coach/generate/         Server route that calls the AI model
  components/
    ui/                         shadcn/ui components
    loading/                    Skeleton, empty state and success animation
  lib/utils.ts                  Class name helper
DEPLOYMENT.md                   Notes on deploying to Vercel
```

## Running it

You need Node.js 20 or newer and an Anthropic API key. The check-in, dashboard and clinician pages work without a key, but the coach will show its fallback message.

```bash
npm install
```

Create `.env.local` with:

```
ANTHROPIC_API_KEY=your-key-here
```

Then start the dev server and open http://localhost:3000:

```bash
npm run dev
```

`npm run build` and `npm start` produce and serve a production build. `npm run lint` runs ESLint. The project has no automated tests.

### Configuration

| Variable | Purpose |
| --- | --- |
| `ANTHROPIC_API_KEY` | Server-only key used by the coach route |

## Limitations

- No authentication and no database. Data lives in one browser's `localStorage`.
- The clinician side uses hardcoded sample patients, and the risk levels are part of that sample data.
- The red-flag check is a short keyword and threshold rule, not a clinical screening tool.
- Nothing here has been clinically validated.

A later, separate project in the same area is [Stasus](https://github.com/dbustosjr/Stasus).
