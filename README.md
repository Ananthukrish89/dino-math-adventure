# Dino Math Adventure

An adventure-based math learning game designed for young children (ages 4+). Guide a friendly T-Rex through dinosaur-themed worlds, solving math puzzles to progress, collect new dinosaurs, and build your own dino park.

## Adventure Worlds

- **Counting Caves** — Number recognition and counting (1–20)
- **Addition Jungle** — Simple addition with sums up to 10
- **Subtraction Summit** — Simple subtraction within 10

Each world has 8 levels with a mix of multiple choice, drag-and-drop, and sortable list interactions. Complete the boss level to unlock a new dinosaur companion.

## Tech Stack

- **React** with **Vite** for fast development and builds
- **React Router v7** with hash-based routing
- **Tailwind CSS** for styling
- **Zustand** for state management
- **Framer Motion** for animations and transitions
- **@dnd-kit** for touch-friendly drag-and-drop interactions
- **Howler.js** for sound effects and background music
- **Web Speech API** for narrating numbers and instructions
- **Vitest** + **React Testing Library** for unit/component tests
- **Playwright** for end-to-end tests

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install and Run

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

### Run Tests

```bash
npm test            # Unit and component tests
npm run test:e2e    # End-to-end tests (Playwright)
```

## Features

- Guided tutorial for first-time players — no reading required
- Hearts/lives system with encouraging feedback (never punishing)
- Star ratings (1–3) per level based on performance
- Dinosaur collection and Dino Park builder
- PIN-protected parent dashboard with accuracy stats
- Offline support via service worker
- Responsive design optimized for tablet landscape (16:9 game container)

## Deployment

Deployed on **Vercel** with automatic deploys on push to `main`.

## License

Private project.
