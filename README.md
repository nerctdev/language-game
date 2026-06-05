# Language Game

A flashcard-style vocabulary learning game built with React + Vite + TypeScript.

Pick a topic, answer multiple-choice questions, build streaks, and watch the mascot react to your progress.

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173 in a browser.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Type-check + production build |
| `npm run preview` | Preview production build |
| `npm test` | Run tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage report |

## Tech Stack

- **Runtime:** Node 18+
- **Framework:** React 19 + TypeScript
- **Build:** Vite 6
- **Testing:** Vitest + React Testing Library
- **Styling:** Vanilla CSS with custom properties
- **Animation:** CSS @keyframes
- **Audio:** Web Audio API (procedural tones)
- **Mascot:** Inline SVG React component

## Project Structure

```
src/
├── main.tsx                # App entry point
├── App.tsx                 # Screen router
├── App.css
├── index.css               # Global styles & CSS vars
├── types/game.ts           # TypeScript interfaces
├── data/topics.ts          # Topic & word data
├── hooks/                  # Custom React hooks
├── context/GameContext.tsx  # State provider
├── components/
│   ├── Common/             # Reusable UI
│   ├── Layout/             # Header, Container
│   ├── Mascot/             # Inline SVG mascot
│   ├── TopicSelect/        # Topic grid
│   ├── Quiz/               # Flashcard quiz
│   └── Results/            # End-of-topic results
└── __tests__/              # Test files
```
