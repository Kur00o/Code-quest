# RPG CODE QUEST 🎮

A gamified coding education platform that combines 8-bit pixel art aesthetics with modern web development. Learn HTML, CSS, and JavaScript through an immersive RPG experience!

## Features ✨

### Core Gameplay
- **Character Creation**: Choose from 6 unique pixel art avatars
- **Skill Assessment**: Take a quiz to determine your starting level
- **Quest System**: 5 fully functional coding challenges covering HTML, CSS, and JavaScript
- **Live Code Editor**: Monaco Editor integration with real-time preview
- **Test Validation**: Automated test cases with instant feedback
- **AI Mentor**: Context-aware hints and guidance system

### Gamification
- **XP & Leveling**: Earn experience points and level up your character
- **Streak System**: Daily login bonuses with visual streak calendar
- **Lives System**: 3 hearts that regenerate over time
- **Achievements**: Unlock badges for completing milestones
- **Leaderboard**: Compete with other coders globally
- **Project Building**: Watch your pixel village grow as you complete quests

### Visual Design
- **8-bit/16-bit Retro Aesthetic**: Pixel art graphics throughout
- **Scanline & CRT Effects**: Authentic retro gaming feel
- **Smooth Animations**: Level-ups, XP gains, quest completions
- **Particle Effects**: Confetti, screen shakes, victory fanfares
- **Sound Effects**: 8-bit bleeps and bloops using Web Audio API

## Tech Stack 🛠️

- **React 18**: Functional components with hooks
- **React Router**: Client-side routing
- **Monaco Editor**: VS Code editor in the browser
- **Framer Motion**: Smooth animations and transitions
- **Chart.js**: Stats visualization
- **LocalStorage**: Persistent user data
- **Vite**: Fast build tool and dev server

## Installation 🚀

1. **Clone the repository**
```bash
cd rpg-code-quest
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to `http://localhost:5173`

## Quick Start Guide 🎯

### First Time Setup
1. Enter a username on the login screen
2. Choose your avatar character
3. Complete the 5-question skill assessment
4. Start your coding adventure!

### Demo Mode
Click "Load Demo" on the login screen to instantly access a pre-configured account at Level 5 with completed quests.

### Completing a Quest
1. Navigate to the Quest Map
2. Select an unlocked quest
3. Read the story and objectives
4. Click "Begin Quest"
5. Write your code in the editor
6. Click "Run" to preview
7. Click "Submit" to test your solution
8. Pass all tests to complete the quest and earn XP!

## Quest Overview 📚

### 1. HTML Village Foundation (Beginner)
- Learn basic HTML structure
- Build a simple village welcome page
- **Reward**: 100 XP

### 2. CSS Forest Styling (Beginner)
- Master CSS selectors and properties
- Style your village with colors and fonts
- **Reward**: 150 XP

### 3. JavaScript Mountain Logic (Intermediate)
- Learn variables, functions, and DOM manipulation
- Add interactivity to your village
- **Reward**: 200 XP

### 4. Flexbox Temple Layout (Intermediate)
- Master CSS Flexbox
- Create responsive layouts
- **Reward**: 200 XP

### 5. Authentication Fortress (Advanced)
- Build login forms with validation
- Store data in localStorage
- **Reward**: 300 XP

## Features in Detail 🎨

### Hint System
- 3 hints per quest
- Progressive difficulty (each hint reveals more)
- AI Mentor chatbot for additional guidance

### Lives System
- Start with 3 hearts
- Lose 1 heart on quest failure
- Hearts regenerate over time

### Streak Tracking
- Daily login tracking
- Streak multiplier for XP (up to 2x at 10 days)
- Visual calendar showing active days
- Milestone rewards at 7, 14, and 30 days

### Achievement System
- 🎯 First Steps: Complete your first quest
- 🔥 7-Day Warrior: Maintain a 7-day streak
- 🎨 CSS Master: Complete all CSS quests
- ⭐ Perfect Score: Complete a quest without hints
- 🤝 Helpful Hero: Help 5 peers

### Project Building
Your pixel village grows with each completed quest:
- HTML Quest → House structures appear
- CSS Quest → Colors and decorations added
- JavaScript Quest → Interactive elements (doors, lights)
- Flexbox Quest → Temple structure
- Auth Quest → Fortress protection

## Keyboard Shortcuts ⌨️

- `Ctrl/Cmd + Enter`: Run code
- `Escape`: Close modals
- Auto-save every 30 seconds

## Browser Support 🌐

- Chrome/Edge (recommended)
- Firefox
- Safari
- Minimum resolution: 1024x768

## Development 💻

### Project Structure
```
rpg-code-quest/
├── src/
│   ├── components/      # Reusable UI components
│   ├── context/         # React Context for state management
│   ├── data/           # Quest data and configurations
│   ├── pages/          # Main page components
│   ├── App.jsx         # Root component with routing
│   └── main.jsx        # Entry point
├── public/             # Static assets
└── package.json        # Dependencies
```

### Key Components
- **GameContext**: Global state management for user data, XP, quests
- **Navbar**: Navigation with avatar display
- **ProgressBar**: Animated XP and progress tracking
- **HeartDisplay**: Lives visualization
- **LevelUpModal**: Celebration animation on level up
- **AchievementModal**: Toast notification for unlocked badges

### Adding New Quests
Edit `src/data/quests.js` and add a new quest object with:
- `id`, `title`, `description`
- `difficulty`, `xpReward`, `estimatedTime`
- `starterCode`, `solution`
- `tests` array with validation functions
- `hints` array for progressive help

## Performance Optimization ⚡

- React.memo for expensive components
- Code splitting with React Router
- Lazy loading for Monaco Editor
- LocalStorage for instant data persistence
- Optimized animations at 60fps

## Future Enhancements 🚀

- Real Claude API integration for AI Mentor
- Multiplayer code battles
- More quest tracks (Python, React, Node.js)
- Social features (friends, chat)
- Mobile app version
- Code playground for experimentation
- Community-created quests

## Troubleshooting 🔧

### Monaco Editor not loading
- Check internet connection (CDN dependency)
- Clear browser cache
- Try a different browser

### Progress not saving
- Check browser localStorage is enabled
- Don't use incognito/private mode
- Check browser console for errors

### Animations laggy
- Close other browser tabs
- Disable browser extensions
- Update graphics drivers

## Credits 👏

- **Font**: Press Start 2P (Google Fonts)
- **Editor**: Monaco Editor (Microsoft)
- **Animations**: Framer Motion
- **Icons**: Unicode Emoji

## License 📄

This project is created for educational purposes.

## Demo Reset 🔄

Click "Reset Demo" in the dashboard sidebar to clear all progress and start fresh.

---

**Built with ❤️ for aspiring developers who love retro gaming!**

Start your coding quest today! 🎮✨
