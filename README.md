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
- `src/data/frontend-lessons.jsx`: full lesson notes for the frontend course
- `src/data/people.js`: team, testimonials and photo captions
- `src/lib/catalog.js`: course order and card text
- `src/app/styles/_tokens.scss`: colours for light and dark mode

A topic becomes a readable lesson when it has an `id` and `content` in `courses.jsx`.
Lesson diagrams show up once the file named in `frontend-lessons.jsx` is added to `public/`.

Lesson progress is saved in the visitor's browser; there are no accounts.
