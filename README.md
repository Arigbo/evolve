# Evolve

Website for Evolve, a hands-on tech training school. Built with Next.js (App Router) and Sass.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Settings

All are optional and go in `.env.local`:

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Address that contact, enrolment and mentor requests are written to. Defaults to `mentors@evolve.com`. |
| `GEMINI_API_KEY` | Turns on the course assistant. The key stays on the server. |
| `GEMINI_MODEL` | Model the assistant uses. Defaults to `gemini-2.5-flash`. |

## Where things are

- `src/data/courses.jsx`: course descriptions, modules and topics
- `src/content/<course>.md`: lesson text and the test for each topic
- `src/data/frontend-lessons.jsx`: illustrated notes for the first frontend lessons
- `src/data/practicals.js`: the practical for each course
- `src/data/people.js`: team, testimonials and photo captions
- `src/lib/catalog.js`: course order, card text, level, what to know first and where a course leads
- `src/components/cloth.jsx`: the pattern for each course; a new course needs one
- `src/components/motion/`: animation, built with GSAP, Lenis and adapted [React Bits](https://github.com/DavidHDev/react-bits) components. All of it switches off for visitors who ask for reduced motion. The slides in the home and about heroes are listed at the top of each page's file.
- `src/app/styles/_tokens.scss`: colours for light and dark mode

## Writing lessons

Each lesson in `src/content` starts with the exact topic title from `courses.jsx`:

```
# Input Devices
Lesson text with **bold**, `code`, "* " and "1. " lists and fenced code blocks.

## A worked example
More text.

## Try it
An exercise. This section comes last and is shown in its own box.

? Which device turns a paper form into a digital image?
+ A scanner
- A monitor
- A speaker
! Scanners read the page in; monitors and speakers send information out.
```

Write at least three questions, with the right answer first. The site mixes the order.
Run `npm run check:content` to find topics with a missing lesson or test.

Lesson progress is saved in the visitor's browser; there are no accounts.
