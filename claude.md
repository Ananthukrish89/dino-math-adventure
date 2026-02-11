# Dino Math Adventure — Project Specification

## Overview

**Dino Math Adventure** is an adventure-based math learning game for a 4-year-old boy. The player guides a friendly T-Rex character through dinosaur-themed worlds, solving math puzzles to progress, collect new dinosaurs, and build their own dino park.

The game should feel fun, colorful, and encouraging — never stressful. It combines learning with exploration and rewards to keep a young child engaged for 10–15 minute sessions.

---

## Target User

- **Age:** 4 years old
- **Current math level:** Can count to 10+, recognizes written numbers
- **Session length:** 10–15 minutes per sitting
- **Device:** Primarily desktop/tablet browser (mobile later)

---

## Tech Stack

- **Frontend:** React (single-page application)
- **Routing:** React Router v6 with hash-based routing (`HashRouter`) — avoids server configuration, works on any static host, and prevents issues with browser back button navigation
- **Styling:** Tailwind CSS — friendly, rounded, colorful design
- **State management:** Zustand with selectors for game state (split into multiple stores to avoid unnecessary re-renders — see State Architecture below)
- **Animation:** Framer Motion — handles page transitions, gesture-based interactions, layout animations, and particle/celebration effects within one library
- **Drag-and-Drop:** @dnd-kit — modern, touch-first, accessible, React-native. Supports pointer events (mouse + touch unified), keyboard fallback, and sortable lists. Chosen specifically because native HTML5 drag-and-drop does NOT work on touch devices.
- **Audio:** Howler.js for sound effects and background music — cross-browser, handles audio sprites, pooling, and mobile audio unlock (first-touch requirement) automatically
- **Narration:** Web Speech API (`speechSynthesis`) for speaking numbers and instructions aloud. Fallback: pre-recorded audio clips for the 20 most common phrases if speech synthesis is unavailable or sounds too robotic. Decision: Web Speech API as primary because it covers dynamic number combinations without requiring hundreds of audio files.
- **Persistence:** localStorage for saving progress (levels completed, dinos collected, park state)
- **Testing:** Vitest for unit/integration tests, React Testing Library for component tests, Playwright for E2E tests
- **Build tool:** Vite
- **Deployment:** Vercel (zero-config for Vite/React, automatic preview deployments per PR)
- **Future considerations:** React Native or PWA for mobile

---

## Game Structure

### Adventure Worlds

The game is divided into themed worlds. **Phase 1 launches with 3 worlds**, with 3 more planned for Phase 2.

#### Phase 1 (MVP)

1. **Counting Caves** 🌋
   - **Concept:** Number recognition and counting (1–20)
   - **Levels:** 8 levels, gradually increasing range
   - **Example tasks:**
     - "How many eggs are in the nest?" (count objects)
     - "Tap the number 7" (number recognition)
     - "Put the numbers in order: 3, 1, 2" (sequencing)
   - **Unlockable dinosaur:** Baby T-Rex companion

2. **Addition Jungle** 🌿
   - **Concept:** Simple addition, starting with sums up to 5, progressing to sums up to 10
   - **Levels:** 8 levels
   - **Example tasks:**
     - "3 dinos + 2 dinos = ?" (visual addition with dino sprites)
     - Drag leaves into a pile to make the right total
     - Multiple choice: "What is 4 + 3?"
   - **Unlockable dinosaur:** Triceratops

3. **Subtraction Summit** 🏔️
   - **Concept:** Simple subtraction, starting within 5, progressing to within 10
   - **Levels:** 8 levels
   - **Example tasks:**
     - "5 dinos minus 2 dinos = ?" (dinos walk away visually)
     - "There were 7 eggs. 3 hatched. How many are left?"
     - Drag-and-drop: remove objects from a group
   - **Unlockable dinosaur:** Stegosaurus

#### Phase 2 (Future Expansion)

4. **Fraction Falls** 🥚
   - Splitting objects into halves and quarters with visual aids
   - Unlockable dinosaur: Brachiosaurus

5. **Multiplication Marsh** 🌊
   - Groups of objects (e.g., "3 groups of 2 dinos")
   - Unlockable dinosaur: Velociraptor

6. **Division Den** 🦕
   - Sharing objects equally among dinosaurs
   - Unlockable dinosaur: Pterodactyl

---

## Difficulty Progression

Each world follows a gradual difficulty curve across its 8 levels:

- **Levels 1–2:** Introduction — very simple problems with heavy visual support and hints
- **Levels 3–5:** Practice — moderate difficulty, less hand-holding, mix of interaction types
- **Levels 6–7:** Challenge — harder problems, less visual support, faster pace
- **Level 8:** Boss level — a fun climactic challenge (e.g., "feed the volcano the right answers!") that rewards the unlockable dinosaur

Within each level, there should be **5–8 questions/tasks**. A level takes roughly 1.5–2 minutes to complete.

---

## Interaction Design

Use a **mix of three interaction types**, varying within and across levels:

### Multiple Choice (Tap/Click)
- Show 2–4 answer options as large, colorful buttons
- Buttons should be big enough for small fingers on tablets
- Minimum tap target: 60px × 60px

### Drag-and-Drop
- Drag objects (eggs, dinos, leaves, rocks) to answer areas
- Implemented with @dnd-kit using `DndContext`, `useDraggable`, and `useDroppable`
- Uses pointer events (unified mouse + touch) — works on tablets out of the box
- Visual feedback on drag: slight scale-up, shadow (via Framer Motion `whileDrag`)
- Snap-to-target on correct placement with animated transition
- Used for counting, grouping, and subtraction (removing objects)

### Sortable List (Sequencing)
- Used for ordering tasks like "Put the numbers in order: 3, 1, 2"
- Implemented with @dnd-kit's `SortableContext` and `useSortable`
- Items displayed as large draggable tiles in a horizontal row
- Visual feedback: lift effect on grab, animated reordering of siblings
- Confirm button after arranging (or auto-check after all items placed)
- This is a distinct interaction from simple drag-to-target — it requires reordering within a list

---

## Reward System

### Dinosaur Collection
- Completing each world's boss level (Level 8) unlocks a new dinosaur character
- Phase 1 collectible dinos: Baby T-Rex, Triceratops, Stegosaurus
- Each dino has a short fun-fact card shown on unlock (e.g., "Triceratops had 3 horns!")
- Collection viewable in a "Dino Album" screen

### Dino Park Builder
- A persistent park screen where collected dinosaurs are placed
- Simple placement: tap to position a dino in the park
- Park grows as more dinos are collected
- Decorations or environment pieces could be unlocked per-level (trees, rocks, a pond) as bonus rewards
- This gives a sense of building something over time

### Per-Level Stars
- Each level awards 1–3 stars based on performance:
  - ⭐ Completed the level
  - ⭐⭐ Completed with 2+ hearts remaining
  - ⭐⭐⭐ Completed with all 3 hearts (no wrong answers)
- Stars are shown on the world map for each level

---

## Hearts / Lives System

- Each level starts with **3 hearts**
- A wrong answer loses 1 heart and shows:
  - A gentle animation (dino looks surprised, not sad)
  - An encouraging message: "Almost! Try again!", "You're so close!", "Oops! Let's try another one!"
  - A **hint** after the first wrong answer on a question (e.g., visual aid, highlight the correct area)
- Losing all 3 hearts: 
  - No harsh "game over" — instead: "Let's take a break and try again! You're doing great!"
  - The level resets and can be retried immediately
- Correct answers show:
  - Celebratory animation (dino jumps, stars burst)
  - Positive messages: "Amazing!", "You got it!", "Roar-some!"

---

## Onboarding & Tutorial

A 4-year-old cannot read instructions. The game must teach its own mechanics through a guided tutorial before real gameplay begins.

### First-Time Tutorial (runs once, before Counting Caves Level 1)
1. **Meet Rex** — The T-Rex companion appears with a wave animation. A voice narrates: "Hi! I'm Rex! Let's play together!"
2. **Learn to Tap** — A single glowing button appears. Voice: "Tap the big button!" On success, celebration. Teaches multiple choice.
3. **Learn to Drag** — A single egg and a nest appear. Voice: "Drag the egg to the nest!" Teaches drag-and-drop with a visual arrow hint.
4. **Learn Hearts** — Voice: "Oops! Sometimes we make mistakes. That's okay! You have 3 hearts." Shows hearts with a gentle animation.
5. **Learn Stars** — Voice: "Get answers right to earn stars!" Shows 3 stars lighting up.

### Design Rules
- Tutorial is 60–90 seconds max
- Every step has a voice narration (Web Speech API)
- Large animated arrows/highlights point to interactive elements
- Cannot fail — the tutorial waits indefinitely for the correct action
- A `tutorialCompleted` flag is saved to localStorage so it only plays once
- Can be replayed from Settings if needed

---

## Visual Design

### Color Palette
- **Primary:** Warm, friendly greens and earthy browns (jungle/prehistoric feel)
- **Accent:** Bright orange, sunny yellow, sky blue
- **UI elements:** Rounded corners, soft shadows, large text
- **Avoid:** Harsh reds for errors (use gentle orange or soft pink instead)
- **Overall vibe:** Bright, warm, inviting — like a picture book

### Typography
- Large, rounded, kid-friendly font (e.g., Nunito, Baloo, or Fredoka One)
- Minimum font size: 24px for game text, 18px for UI elements
- Numbers displayed extra-large in math problems (36px+)

### Characters
- **Main character:** A cute, cartoonish T-Rex (the player's dino)
  - Expressive — happy, excited, surprised (never angry or scary)
  - Appears on every screen as a guide/companion
- **Unlockable dinos:** Same friendly art style, each with a distinct color/personality
- **Art style:** Simple, flat/semi-flat illustrations with soft edges — think "cute dino stickers"
- Consider using SVG illustrations or a consistent sprite sheet

### Animations
- Smooth, playful transitions between screens (Framer Motion `AnimatePresence` for route transitions)
- Celebrate correct answers with particle effects (stars, confetti) — use Framer Motion variants with staggered children
- Subtle idle animations on characters (breathing, blinking, tail wagging) — CSS keyframe animations to keep these lightweight
- Keep animations short (<1 second) so they don't slow gameplay
- Use `motion.div` with `layoutId` for shared element transitions (e.g., dino card from Album to Park)

---

## Audio Design

### Sound Effects
- **Correct answer:** Happy chime or "ding!" + dino roar of approval
- **Wrong answer:** Gentle "boop" or soft thud (never harsh buzzer)
- **Level complete:** Triumphant fanfare + dino celebration roar
- **Button taps:** Soft click/pop
- **Drag-and-drop:** Soft pickup/place sounds
- **Dinosaur unlock:** Special dramatic reveal sound

### Background Music
- Light, cheerful, looping instrumental music
- Different music per world (jungle drums for Addition Jungle, mystical tones for Counting Caves, etc.)
- Volume should be low — supportive, not distracting
- Must include a **mute button** easily accessible on every screen

---

## Navigation & Screens

### Routing (React Router v6 + HashRouter)

```
#/                    → Splash Screen (auto-redirects to /menu after 3s)
#/menu                → Main Menu
#/worlds              → World Map
#/worlds/:worldId     → Level Select for a specific world
#/play/:worldId/:level → Gameplay Screen
#/complete/:worldId/:level → Level Complete
#/park                → Dino Park
#/album               → Dino Album
#/parent              → Parent Dashboard (PIN gate)
#/settings            → Settings
#/tutorial            → Tutorial (first-time only)
```

**Back button behavior:** Each screen has a clear parent in the hierarchy. Browser back navigates up one level. During active gameplay, back triggers a "Are you sure?" confirmation (pause overlay) to prevent accidental exits.

### Screen Flow

```
Splash Screen → Main Menu → World Map → Level Select → Gameplay → Level Complete
                    │                                                    │
                    ├── Dino Park                                        └── → Back to Level Select
                    ├── Dino Album
                    ├── Parent Dashboard (PIN-protected)
                    └── Settings (sound, music toggle)
```

### Key Screens

1. **Splash Screen** — Animated logo/title with a roaring T-Rex
2. **Main Menu** — Play, Dino Park, Dino Album, Settings, Parent Dashboard
3. **World Map** — Shows all worlds (locked/unlocked). Phase 1: 3 worlds visible. Phase 2 worlds shown as "Coming Soon" silhouettes
4. **Level Select** — Grid of 8 levels per world, showing stars earned and lock status
5. **Gameplay Screen** — The math problem area, hearts display, current level indicator
6. **Level Complete** — Stars earned, option to continue or replay
7. **Dino Park** — Interactive park where collected dinos roam
8. **Dino Album** — Grid of all dinos (collected shown in color, locked shown as silhouettes)
9. **Parent Dashboard** — PIN-protected (simple 4-digit code). Shows:
   - Levels completed per world
   - Accuracy percentage per world
   - Total time played
   - Strongest/weakest areas
10. **Settings** — Music on/off, sound effects on/off, reset progress (with confirmation)

---

## Data & Persistence

### Saved in localStorage

```json
{
  "schemaVersion": 1,
  "playerName": "Buddy",
  "tutorialCompleted": true,
  "worlds": {
    "counting-caves": {
      "unlocked": true,
      "levels": {
        "1": { "completed": true, "stars": 3, "attempts": 1 },
        "2": { "completed": true, "stars": 2, "attempts": 2 },
        "3": { "completed": false, "stars": 0, "attempts": 0 }
      }
    },
    "addition-jungle": {
      "unlocked": false,
      "levels": {}
    }
  },
  "dinosCollected": ["baby-trex"],
  "parkLayout": [
    { "dinoId": "baby-trex", "x": 0.15, "y": 0.40 }
  ],
  "stats": {
    "totalQuestionsAnswered": 45,
    "totalCorrect": 38,
    "totalPlayTimeMinutes": 32,
    "worldAccuracy": {
      "counting-caves": 0.89
    },
    "conceptAccuracy": {
      "counting": { "correct": 20, "total": 22 },
      "number-recognition": { "correct": 10, "total": 12 },
      "sequencing": { "correct": 5, "total": 8 },
      "addition-to-5": { "correct": 0, "total": 0 },
      "addition-to-10": { "correct": 0, "total": 0 },
      "subtraction-within-5": { "correct": 0, "total": 0 },
      "subtraction-within-10": { "correct": 0, "total": 0 }
    }
  },
  "settings": {
    "musicOn": true,
    "sfxOn": true
  },
  "parentPIN": "a]hashed-sha256-value"
}
```

### Data Versioning & Migration
- The `schemaVersion` field tracks the save data format
- On app load, compare saved `schemaVersion` against the current app version
- If the saved version is older, run migration functions sequentially (v1→v2, v2→v3, etc.)
- Migrations are pure functions: `(oldData) => newData` — stored in `utils/migrations.js`
- If data is missing or corrupted, fall back to a clean default state (never crash)

### Park Layout Coordinates
- Park positions use **normalized values (0–1)** instead of absolute pixels
- This ensures layouts render correctly across different screen sizes
- `x: 0.15` means 15% from the left edge, `y: 0.40` means 40% from the top
- Park has a fixed aspect ratio (16:9) to keep placement consistent

### Parent PIN Security
- PIN is hashed using SHA-256 via the Web Crypto API (`crypto.subtle.digest`) before storing
- On entry, hash the input and compare against the stored hash
- Not bulletproof security, but prevents casual reading from localStorage

### Concept Accuracy Tracking
- Each question is tagged with a `concept` (e.g., `counting`, `number-recognition`, `sequencing`, `addition-to-5`)
- On every answer, the relevant concept's `correct` and `total` counters are incremented
- The Parent Dashboard uses this to calculate per-concept accuracy and identify strongest/weakest areas
- Concepts are defined per-world in the level data files

### World Unlocking Logic
- **Counting Caves:** Unlocked by default
- **Addition Jungle:** Unlocks after completing Level 5 of Counting Caves
- **Subtraction Summit:** Unlocks after completing Level 5 of Addition Jungle
- This allows early access to the next world without requiring 100% completion

---

## Accessibility & UX Considerations

- All interactive elements must be large and easy to tap (minimum 60px touch targets)
- High contrast between text and backgrounds
- No reading required for gameplay — use icons, images, and audio cues
- Numbers and instructions spoken aloud via Web Speech API so the child can play independently
- No timers or time pressure on any level — let the child think at their own pace
- Progress auto-saves after every completed level

---

## Responsive Design

### Breakpoints
- **Tablet landscape (primary target):** 1024px–1366px wide (iPad, iPad Air, iPad Pro)
- **Tablet portrait:** 768px–1024px wide
- **Desktop:** 1366px+ (game area capped at 1200px max-width, centered)
- **Small screens below 768px:** Supported but not optimized for Phase 1

### Layout Strategy
- Game area uses a **fixed 16:9 aspect ratio container** centered on screen, with letterboxing (colored bars) on non-matching screens
- All internal positioning uses **relative/percentage units** within the game container
- This ensures the game looks identical on every device — no layout shifts between tablet and desktop
- Tailwind responsive utilities for UI chrome (menus, settings) outside the game area

### Orientation
- **Recommended:** Landscape on tablets (more horizontal space for math problems + answer areas)
- Show a friendly "Please rotate your device" overlay if the viewport is narrower than 768px in portrait mode
- Do not force orientation lock — just recommend it

---

## Error Handling & Resilience

### localStorage Failures
- Wrap all `localStorage` reads in try/catch
- On load: validate saved data against expected schema using a lightweight validation function in `utils/storage.js`
- If data is missing, corrupted, or unparseable: silently reset to default state (never show an error to the child)
- If `localStorage` is full or unavailable (private browsing): game still works in-memory, but progress won't persist. Show a warning only in the Parent Dashboard.

### React Error Boundaries
- Wrap the app in a top-level error boundary that shows a friendly "Oops! Something went wrong" screen with a T-Rex illustration and a "Go Home" button
- Wrap the Gameplay screen in a second error boundary so a crash in one level doesn't break the whole app — falls back to Level Select

### Asset Loading
- Show a simple loading screen with an animated T-Rex while assets (images, audio) load on first visit
- If an image fails to load: render a colored placeholder shape (not a broken image icon)
- If audio fails to load: game continues silently — audio is enhancement, not critical

---

## State Architecture

### Zustand Stores (split to prevent unnecessary re-renders)

1. **`useGameProgressStore`** — Worlds, levels, stars, attempts, dinos collected, tutorial status
2. **`useSettingsStore`** — Music on/off, SFX on/off, parent PIN
3. **`useAudioStore`** — Current track playing, volume, muted state (ephemeral, not persisted)
4. **`useGameplayStore`** — Current level state: hearts remaining, current question index, answers given (ephemeral, reset per level)
5. **`useStatsStore`** — Lifetime stats, concept accuracy, play time

### Persistence
- `useGameProgressStore`, `useSettingsStore`, and `useStatsStore` are persisted to localStorage using Zustand's `persist` middleware
- `useAudioStore` and `useGameplayStore` are ephemeral (not persisted)
- All persisted stores share a single localStorage key (`dino-math-save`) to keep the save data unified and versionable

---

## Question Generation Strategy

### Hybrid Approach: Templates + Hand-Authored Boss Levels

**Levels 1–7: Template-based procedural generation**
- Each level defines a **template config** (not individual questions) in the level data files
- Template config specifies: number range, operation, number of operands, interaction type(s), concept tag
- `questionGenerator.js` reads the config and produces randomized questions each time a level is played
- Generator enforces constraints:
  - No duplicate questions within a single level attempt
  - Answers are always non-negative integers (no negative results in subtraction)
  - Wrong answer choices are plausible (close to correct answer, never negative, never duplicate)
  - At least one question per interaction type specified in the config

**Example template config for Addition Jungle Level 3:**
```js
{
  level: 3,
  questionCount: 6,
  concept: "addition-to-5",
  numberRange: [1, 5],
  operation: "addition",
  interactionTypes: ["multiple-choice", "drag-and-drop"],
  choiceCount: 3,  // number of MC options
  visualTheme: "leaves" // which art assets to use
}
```

**Level 8 (Boss Levels): Hand-authored**
- Boss levels are scripted sequences with specific questions, narrative beats, and a climactic reveal
- Stored as full question arrays (not templates) in the level data files
- This allows unique boss experiences like "feed the volcano" or "rescue the baby dino"

**Replay behavior:**
- Questions are regenerated on every level attempt (from templates), so replays feel fresh
- Boss levels use the same scripted sequence each time (intentional — they're set-piece moments)

---

## Art & Asset Pipeline

### Phase 1 Approach: SVG-First with Placeholders

**Character & Object Art:**
- All game characters and objects are **inline SVGs** — scalable, lightweight, easily themed with CSS/Tailwind colors
- Phase 1 starts with **simple geometric placeholder art** (colored circles for dinos, rectangles for objects) to unblock development
- Placeholder art is progressively replaced with polished SVG illustrations
- Each dino has 3 expression states as SVG variants: `happy`, `surprised`, `celebrating`

**Backgrounds:**
- Each world has a single background illustration (SVG or optimized PNG)
- Parallax layers for depth effect (sky, far hills, near ground) — 3 layers max

**Asset Organization:**
```
src/assets/
├── dinos/
│   ├── trex/
│   │   ├── happy.svg
│   │   ├── surprised.svg
│   │   └── celebrating.svg
│   ├── triceratops/
│   └── stegosaurus/
├── objects/
│   ├── egg.svg
│   ├── leaf.svg
│   ├── rock.svg
│   └── nest.svg
├── backgrounds/
│   ├── counting-caves.svg
│   ├── addition-jungle.svg
│   └── subtraction-summit.svg
├── ui/
│   ├── heart.svg
│   ├── star.svg
│   ├── lock.svg
│   └── button-bg.svg
├── audio/
│   ├── sfx/
│   │   ├── correct.mp3
│   │   ├── wrong.mp3
│   │   ├── level-complete.mp3
│   │   ├── button-tap.mp3
│   │   ├── drag-pickup.mp3
│   │   ├── drag-place.mp3
│   │   └── dino-unlock.mp3
│   └── music/
│       ├── counting-caves-loop.mp3
│       ├── addition-jungle-loop.mp3
│       ├── subtraction-summit-loop.mp3
│       └── menu-loop.mp3
└── fonts/
    └── fredoka-one.woff2
```

**Audio Assets:**
- Sound effects: Source from free SFX libraries (freesound.org, mixkit.co) or generate with Tone.js during development
- Music loops: Source from royalty-free libraries (Kevin MacLeod, Pixabay Audio) — ~30 second loops per world
- All audio compressed to MP3 (128kbps) with OGG fallback for older browsers

---

## Offline & Caching (Phase 1 Lite)

- Register a **service worker** (via Vite PWA plugin) to cache all static assets (JS, CSS, SVGs, fonts, audio) on first load
- After initial load, the game works fully offline — no network needed for gameplay
- Service worker uses a **cache-first** strategy for assets, **network-first** for the HTML shell
- This is not a full PWA (no install prompt, no manifest) — just offline reliability
- Full PWA with install prompt and manifest is deferred to Phase 2

---

## Project Phases

### Phase 1 — MVP
- [ ] Project setup (React + Vite + Tailwind + React Router + Zustand + Framer Motion + @dnd-kit + Howler.js)
- [ ] Routing setup with HashRouter and all screen routes
- [ ] Zustand store architecture (5 stores: progress, settings, audio, gameplay, stats)
- [ ] localStorage persistence with schema versioning and validation
- [ ] Placeholder SVG art for all dinos, objects, and backgrounds
- [ ] Onboarding tutorial flow (5 steps: meet Rex, tap, drag, hearts, stars)
- [ ] Core game engine (question generator from templates, answer checking, hearts system, star scoring, concept tagging)
- [ ] Three interaction components: MultipleChoice, DragAndDrop, SortableList
- [ ] Main menu, world map, level select screens
- [ ] Counting Caves (8 levels — 7 templated + 1 hand-authored boss)
- [ ] Addition Jungle (8 levels — 7 templated + 1 hand-authored boss)
- [ ] Subtraction Summit (8 levels — 7 templated + 1 hand-authored boss)
- [ ] Web Speech API narration for numbers and instructions
- [ ] Dinosaur unlock system + Dino Album
- [ ] Dino Park (normalized coordinate placement of collected dinos)
- [ ] Sound effects + background music (Howler.js)
- [ ] Parent dashboard (PIN-protected with SHA-256 hashing, concept accuracy display)
- [ ] Settings screen (music/SFX toggle, replay tutorial, reset progress)
- [ ] React error boundaries (app-level + gameplay-level)
- [ ] Responsive layout: 16:9 game container, landscape recommendation overlay
- [ ] Service worker for offline asset caching (Vite PWA plugin)
- [ ] Polish: Framer Motion page transitions, celebration particles, idle animations
- [ ] Testing: unit tests for question generator & game logic, component tests for interaction types, E2E test for one full level playthrough
- [ ] Deploy to Vercel

### Phase 2 — Expansion
- [ ] Fraction Falls world
- [ ] Multiplication Marsh world
- [ ] Division Den world
- [ ] Additional unlockable dinos
- [ ] Dino Park decorations and expansion
- [ ] More question variety and mini-games
- [ ] Replace placeholder SVGs with polished illustrations
- [ ] Pre-recorded audio narration fallback for common phrases
- [ ] Full PWA (install prompt, manifest, app icon)
- [ ] Mobile optimization (portrait layout, smaller breakpoints)
- [ ] Optional: player name entry / avatar customization
- [ ] Optional: per-level decoration rewards for Dino Park

---

## File Structure (Suggested)

```
src/
├── components/
│   ├── game/
│   │   ├── QuestionCard.jsx        # Renders a math question with narration trigger
│   │   ├── MultipleChoice.jsx      # Tap-to-answer component
│   │   ├── DragAndDrop.jsx         # @dnd-kit drag-to-target interaction
│   │   ├── SortableList.jsx        # @dnd-kit sortable sequencing interaction
│   │   ├── HeartsDisplay.jsx       # Shows remaining hearts
│   │   ├── StarsDisplay.jsx        # Shows stars earned
│   │   ├── CelebrationOverlay.jsx  # Correct answer particle animation (Framer Motion)
│   │   └── PauseOverlay.jsx        # Pause/confirm-exit overlay for back button
│   ├── screens/
│   │   ├── SplashScreen.jsx
│   │   ├── MainMenu.jsx
│   │   ├── WorldMap.jsx
│   │   ├── LevelSelect.jsx
│   │   ├── GameplayScreen.jsx
│   │   ├── LevelComplete.jsx
│   │   ├── DinoPark.jsx
│   │   ├── DinoAlbum.jsx
│   │   ├── ParentDashboard.jsx
│   │   ├── Settings.jsx
│   │   └── Tutorial.jsx            # First-time onboarding flow
│   ├── ui/
│   │   ├── Button.jsx
│   │   ├── DinoCharacter.jsx       # SVG dino with expression prop (happy/surprised/celebrating)
│   │   ├── ProgressBar.jsx
│   │   ├── LoadingScreen.jsx       # Asset loading indicator
│   │   └── RotateDeviceOverlay.jsx # Portrait mode "please rotate" message
│   └── ErrorBoundary.jsx           # Reusable error boundary with friendly fallback UI
├── stores/
│   ├── useGameProgressStore.js     # Worlds, levels, stars, dinos, tutorial flag
│   ├── useSettingsStore.js         # Music/SFX toggles, parent PIN hash
│   ├── useAudioStore.js            # Current track, volume (ephemeral)
│   ├── useGameplayStore.js         # Hearts, current question, answers (ephemeral)
│   └── useStatsStore.js            # Lifetime stats, concept accuracy
├── data/
│   ├── worlds.js                   # World definitions, unlock conditions, metadata
│   ├── concepts.js                 # Concept definitions (counting, addition-to-5, etc.)
│   ├── levels/
│   │   ├── counting-caves.js       # Template configs for levels 1-7, scripted level 8
│   │   ├── addition-jungle.js
│   │   └── subtraction-summit.js
│   └── dinosaurs.js                # Dino definitions (name, expressions, fun facts)
├── hooks/
│   ├── useAudio.js                 # Howler.js sound effect and music management
│   └── useNarration.js             # Web Speech API wrapper for speaking numbers/instructions
├── utils/
│   ├── questionGenerator.js        # Template-based randomized question generation
│   ├── storage.js                  # localStorage read/write with validation and error handling
│   ├── migrations.js               # Save data schema migration functions (v1→v2, etc.)
│   ├── hashPin.js                  # SHA-256 PIN hashing via Web Crypto API
│   └── audio.js                    # Audio file loading, preloading, and sprite management
├── assets/
│   ├── dinos/                      # Per-dino SVGs with expression variants
│   │   ├── trex/
│   │   ├── triceratops/
│   │   └── stegosaurus/
│   ├── objects/                    # Game object SVGs (egg, leaf, rock, nest)
│   ├── backgrounds/                # Per-world background SVGs/PNGs
│   ├── ui/                         # UI element SVGs (heart, star, lock, button-bg)
│   ├── audio/
│   │   ├── sfx/                    # Sound effects (MP3)
│   │   └── music/                  # Background music loops per world (MP3)
│   └── fonts/
├── router.jsx                      # React Router route definitions
├── App.jsx                         # Root layout, error boundaries, AnimatePresence
├── main.jsx
└── index.css

tests/
├── unit/
│   ├── questionGenerator.test.js   # Template-to-question generation, constraints, edge cases
│   ├── storage.test.js             # Validation, migration, corruption recovery
│   └── hashPin.test.js             # PIN hashing
├── components/
│   ├── MultipleChoice.test.jsx     # Tap interaction, correct/wrong feedback
│   ├── DragAndDrop.test.jsx        # Drag-to-target interaction
│   └── SortableList.test.jsx       # Sequencing interaction
└── e2e/
    └── fullLevel.spec.js           # Playwright: complete one full level start-to-finish
```

---

## Key Design Principles

1. **Fun first, learning second** — If it's not fun, he won't play. The math should feel like part of the adventure, not a quiz.
2. **Never punish, always encourage** — Wrong answers are learning moments, not failures.
3. **Visual over text** — A 4-year-old can't read. Use pictures, icons, colors, and audio to communicate.
4. **Big and tappable** — Design for small hands on a tablet screen.
5. **Short and sweet** — Levels should be completable in under 2 minutes. Sessions in 10–15 minutes.
6. **Celebrate everything** — Every correct answer, every level, every star, every new dino should feel like an achievement.
