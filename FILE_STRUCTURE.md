# RPG CODE QUEST - File Structure

## Complete Project Tree

```
rpg-code-quest/
│
├── 📄 package.json                 # Dependencies and scripts
├── 📄 vite.config.js              # Vite configuration
├── 📄 index.html                  # Entry HTML file
├── 📄 .gitignore                  # Git ignore rules
│
├── 📖 README.md                   # Full documentation
├── 📖 SETUP.md                    # Installation guide
├── 📖 DEMO_GUIDE.md               # Judge's demo walkthrough
├── 📖 PROJECT_SUMMARY.md          # Project overview
├── 📖 FILE_STRUCTURE.md           # This file
├── 📄 START_HERE.txt              # Quick start instructions
├── 🔧 start.bat                   # Windows quick start script
│
├── 📁 src/
│   │
│   ├── 📄 main.jsx                # React entry point
│   ├── 📄 App.jsx                 # Root component with routing
│   ├── 🎨 index.css               # Global styles & animations
│   │
│   ├── 📁 components/             # Reusable UI Components
│   │   ├── 📄 Navbar.jsx          # Navigation bar with avatar
│   │   ├── 🎨 Navbar.css
│   │   ├── 📄 ProgressBar.jsx     # Animated XP progress bars
│   │   ├── 🎨 ProgressBar.css
│   │   ├── 📄 HeartDisplay.jsx    # Lives visualization (hearts)
│   │   ├── 🎨 HeartDisplay.css
│   │   ├── 📄 LevelUpModal.jsx    # Level-up celebration modal
│   │   ├── 🎨 LevelUpModal.css
│   │   ├── 📄 AchievementModal.jsx # Achievement notification toast
│   │   └── 🎨 AchievementModal.css
│   │
│   ├── 📁 context/                # State Management
│   │   └── 📄 GameContext.jsx     # Global game state (user, XP, quests)
│   │
│   ├── 📁 data/                   # Content & Configuration
│   │   └── 📄 quests.js           # All quest data, tests, hints
│   │
│   └── 📁 pages/                  # Main Application Pages
│       ├── 📄 Login.jsx           # Character creation & authentication
│       ├── 🎨 Login.css
│       ├── 📄 Dashboard.jsx       # Main hub with stats & village
│       ├── 🎨 Dashboard.css
│       ├── 📄 QuestMap.jsx        # Quest selection grid
│       ├── 🎨 QuestMap.css
│       ├── 📄 QuestDetail.jsx     # Quest information & story
│       ├── 🎨 QuestDetail.css
│       ├── 📄 QuestChallenge.jsx  # Code editor & challenge
│       ├── 🎨 QuestChallenge.css
│       ├── 📄 Profile.jsx         # User stats & achievements
│       ├── 🎨 Profile.css
│       ├── 📄 Leaderboard.jsx     # Rankings & competition
│       └── 🎨 Leaderboard.css
│
└── 📁 node_modules/               # Dependencies (created after npm install)
```

## File Descriptions

### Root Configuration Files

| File | Purpose | Lines |
|------|---------|-------|
| `package.json` | Dependencies, scripts, project metadata | ~30 |
| `vite.config.js` | Vite build configuration | ~10 |
| `index.html` | HTML entry point, loads React app | ~20 |
| `.gitignore` | Git ignore patterns | ~20 |

### Documentation Files

| File | Purpose | Size |
|------|---------|------|
| `README.md` | Complete project documentation | ~500 lines |
| `SETUP.md` | Installation and setup guide | ~300 lines |
| `DEMO_GUIDE.md` | 5-minute demo walkthrough | ~400 lines |
| `PROJECT_SUMMARY.md` | Comprehensive project overview | ~600 lines |
| `FILE_STRUCTURE.md` | This file - project structure | ~200 lines |
| `START_HERE.txt` | Quick start instructions | ~100 lines |

### Source Files

#### Core Application

| File | Purpose | Lines | Key Features |
|------|---------|-------|--------------|
| `src/main.jsx` | React entry point | ~10 | Renders App to DOM |
| `src/App.jsx` | Root component | ~50 | Routing, GameProvider |
| `src/index.css` | Global styles | ~300 | Animations, theme, effects |

#### Components (Reusable UI)

| Component | Purpose | Lines | Features |
|-----------|---------|-------|----------|
| `Navbar` | Navigation bar | ~100 | Avatar, menu, active states |
| `ProgressBar` | XP progress | ~50 | Animated filling, colors |
| `HeartDisplay` | Lives display | ~40 | Heart animations, states |
| `LevelUpModal` | Level-up popup | ~80 | Confetti, shake, sound |
| `AchievementModal` | Achievement toast | ~60 | Slide-in, auto-dismiss |

#### Context (State Management)

| File | Purpose | Lines | Key Functions |
|------|---------|-------|---------------|
| `GameContext.jsx` | Global state | ~250 | login, addXP, completeQuest, useHint, playSound |

#### Data

| File | Purpose | Lines | Content |
|------|---------|-------|---------|
| `quests.js` | Quest content | ~500 | 5 quests with tests, hints, solutions |

#### Pages (Main Views)

| Page | Purpose | Lines | Key Features |
|------|---------|-------|--------------|
| `Login` | Character creation | ~300 | Avatar selection, quiz, animations |
| `Dashboard` | Main hub | ~400 | Stats, village, next quest, leaderboard |
| `QuestMap` | Quest selection | ~150 | Grid layout, locked/unlocked states |
| `QuestDetail` | Quest info | ~200 | Story, objectives, NPC dialogue |
| `QuestChallenge` | Code editor | ~500 | Monaco Editor, tests, hints, AI mentor |
| `Profile` | User stats | ~300 | Achievements, streak, completed quests |
| `Leaderboard` | Rankings | ~200 | Podium, list, user position |

## Code Statistics

### Total Lines of Code

| Category | Files | Lines | Percentage |
|----------|-------|-------|------------|
| Components | 10 | ~800 | 16% |
| Pages | 14 | ~2,400 | 48% |
| Context | 1 | ~250 | 5% |
| Data | 1 | ~500 | 10% |
| Styles | 15 | ~1,000 | 20% |
| Config | 4 | ~50 | 1% |
| **Total** | **45** | **~5,000** | **100%** |

### File Size Distribution

```
Small (< 100 lines):    15 files (33%)
Medium (100-300 lines): 20 files (44%)
Large (> 300 lines):    10 files (23%)
```

## Component Dependencies

### Dependency Graph

```
App.jsx
├── GameProvider (GameContext)
├── Router
│   ├── Login
│   │   └── GameContext
│   ├── Dashboard
│   │   ├── Navbar
│   │   ├── ProgressBar
│   │   ├── HeartDisplay
│   │   └── GameContext
│   ├── QuestMap
│   │   ├── Navbar
│   │   └── GameContext
│   ├── QuestDetail
│   │   ├── Navbar
│   │   └── GameContext
│   ├── QuestChallenge
│   │   ├── Navbar
│   │   ├── Monaco Editor
│   │   └── GameContext
│   ├── Profile
│   │   ├── Navbar
│   │   └── GameContext
│   └── Leaderboard
│       ├── Navbar
│       └── GameContext
├── LevelUpModal
│   └── GameContext
└── AchievementModal
    └── GameContext
```

## Import Structure

### External Dependencies

```javascript
// React & Router
import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Animations
import { motion, AnimatePresence } from 'framer-motion'

// Code Editor
import Editor from '@monaco-editor/react'

// Charts (for future use)
import { Chart } from 'chart.js'
```

### Internal Imports

```javascript
// Context
import { useGame } from '../context/GameContext'

// Components
import Navbar from '../components/Navbar'
import ProgressBar from '../components/ProgressBar'
import HeartDisplay from '../components/HeartDisplay'

// Data
import { QUESTS, QUEST_ORDER } from '../data/quests'

// Styles
import './ComponentName.css'
```

## Data Flow

### User Data Flow

```
Login Page
    ↓
GameContext.login()
    ↓
localStorage.setItem('rpg_user', userData)
    ↓
All Pages (via useGame hook)
    ↓
GameContext.updateUser()
    ↓
localStorage.setItem('rpg_user', updatedData)
```

### Quest Completion Flow

```
QuestChallenge
    ↓
User writes code
    ↓
Click "Submit"
    ↓
Run tests (quests.js)
    ↓
All tests pass?
    ↓
GameContext.completeQuest()
    ↓
GameContext.addXP()
    ↓
Check for level-up
    ↓
Show LevelUpModal
    ↓
Update localStorage
    ↓
Navigate to Dashboard
```

## Styling Architecture

### CSS Organization

```
Global Styles (index.css)
├── CSS Variables (colors, fonts)
├── Reset & Base styles
├── Utility classes
├── Animations (@keyframes)
└── Global effects (scanlines, CRT)

Component Styles (*.css)
├── Component-specific classes
├── Responsive breakpoints
├── Hover/active states
└── Animations
```

### CSS Variables

```css
:root {
  --purple: #6C5CE7;
  --blue: #00B8D4;
  --mint: #00D9A3;
  --gold: #FFD700;
  --dark-bg: #1A202C;
  --dark-panel: #2D3748;
  --text-light: #E2E8F0;
  --text-dim: #A0AEC0;
}
```

## Build Output

### Development Build

```
npm run dev
→ Vite dev server on http://localhost:5173
→ Hot Module Replacement (HMR) enabled
→ Source maps for debugging
```

### Production Build

```
npm run build
→ dist/
    ├── index.html
    ├── assets/
    │   ├── index-[hash].js    (~200KB minified)
    │   └── index-[hash].css   (~50KB minified)
    └── vite.svg
```

## Key Directories

### `/src/components/`
Reusable UI components used across multiple pages. Each component has its own JSX and CSS file.

### `/src/pages/`
Main application pages/views. Each page represents a route in the application.

### `/src/context/`
React Context for global state management. Contains all game logic and user data.

### `/src/data/`
Static data and configurations. Quest content, test cases, and hints.

## File Naming Conventions

- **Components**: PascalCase (e.g., `ProgressBar.jsx`)
- **Pages**: PascalCase (e.g., `Dashboard.jsx`)
- **Styles**: Match component name (e.g., `ProgressBar.css`)
- **Data**: camelCase (e.g., `quests.js`)
- **Config**: lowercase (e.g., `vite.config.js`)

## Import Paths

All imports use relative paths:
```javascript
// From pages to components
import Navbar from '../components/Navbar'

// From pages to context
import { useGame } from '../context/GameContext'

// From pages to data
import { QUESTS } from '../data/quests'
```

## Asset Loading

### Fonts
```html
<!-- Google Fonts CDN -->
<link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap">
```

### Monaco Editor
```javascript
// Loaded from CDN via @monaco-editor/react
import Editor from '@monaco-editor/react'
```

## LocalStorage Keys

```javascript
'rpg_user'                    // User profile data
'quest_[questId]_code'        // Saved code for each quest
```

## Environment

### Development
- Vite dev server with HMR
- Source maps enabled
- React DevTools compatible
- Fast refresh on save

### Production
- Minified and optimized
- Tree-shaking applied
- Code splitting
- Gzip compression ready

---

## Quick Navigation

**Want to modify:**
- Quest content? → `src/data/quests.js`
- User logic? → `src/context/GameContext.jsx`
- Main hub? → `src/pages/Dashboard.jsx`
- Code editor? → `src/pages/QuestChallenge.jsx`
- Styles? → `src/index.css` or component CSS files
- Routes? → `src/App.jsx`

**Want to add:**
- New quest? → Edit `src/data/quests.js`
- New page? → Create in `src/pages/` and add route in `App.jsx`
- New component? → Create in `src/components/`
- New achievement? → Update `GameContext.jsx` and `Profile.jsx`

---

**Total Project Size**: ~5,000 lines of code across 45 files
**Build Size**: ~250KB (minified + gzipped)
**Dependencies**: 8 packages (React, Router, Monaco, Framer Motion, etc.)
