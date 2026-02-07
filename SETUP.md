# RPG CODE QUEST - Setup Instructions

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (version 16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

To check if you have them installed:
```bash
node --version
npm --version
```

## Installation Steps

### Step 1: Navigate to Project Directory
```bash
cd rpg-code-quest
```

### Step 2: Install Dependencies
This will install all required packages (React, Monaco Editor, Framer Motion, etc.)
```bash
npm install
```

This may take 2-3 minutes depending on your internet connection.

### Step 3: Start Development Server
```bash
npm run dev
```

You should see output like:
```
VITE v5.0.8  ready in 500 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### Step 4: Open in Browser
Open your browser and navigate to:
```
http://localhost:5173
```

## First Time Usage

### Option 1: Create New Account
1. Enter a username (max 20 characters)
2. Choose your avatar from 6 options
3. Complete the 5-question skill assessment
4. Start coding!

### Option 2: Load Demo Account
Click "Load Demo" to instantly access:
- Level 5 character
- 2 completed quests
- 1 quest in progress
- 850 XP
- 7-day streak
- Multiple achievements

## Building for Production

To create an optimized production build:
```bash
npm run build
```

The built files will be in the `dist` folder.

To preview the production build:
```bash
npm run preview
```

## Troubleshooting

### Issue: "npm: command not found"
**Solution**: Install Node.js from https://nodejs.org/

### Issue: Port 5173 already in use
**Solution**: Kill the process using that port or Vite will automatically use the next available port (5174, 5175, etc.)

### Issue: Dependencies installation fails
**Solution**: 
1. Delete `node_modules` folder
2. Delete `package-lock.json`
3. Run `npm install` again

### Issue: Monaco Editor not loading
**Solution**: 
- Check internet connection (Monaco loads from CDN)
- Try clearing browser cache
- Disable browser extensions that might block CDN requests

### Issue: Blank screen after starting
**Solution**:
1. Check browser console for errors (F12)
2. Ensure you're using a modern browser (Chrome, Firefox, Edge, Safari)
3. Try hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

## System Requirements

### Minimum
- **OS**: Windows 10, macOS 10.14, or Linux
- **Browser**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **RAM**: 4GB
- **Screen**: 1024x768

### Recommended
- **OS**: Windows 11, macOS 12+, or Linux
- **Browser**: Latest Chrome or Edge
- **RAM**: 8GB+
- **Screen**: 1920x1080 or higher

## Features to Test

Once running, try these features:

1. **Login Flow**: Create account → Choose avatar → Take quiz
2. **Dashboard**: View stats, current project, next quest
3. **Quest Map**: Browse all available quests
4. **Quest Challenge**: Complete HTML Village quest
5. **Code Editor**: Write code, run preview, submit tests
6. **Hints**: Use hint system (3 per quest)
7. **AI Mentor**: Chat with AI for guidance
8. **Profile**: View achievements, streak, completed quests
9. **Leaderboard**: See top coders
10. **Level Up**: Complete quest to see level-up animation

## Demo Flow (3-5 minutes)

For judges/reviewers, here's a quick demo path:

1. Click "Load Demo" on login
2. Explore Dashboard (see Level 5 character, village progress)
3. Click "Continue Building" or go to Quest Map
4. Select "JavaScript Mountain Logic" quest
5. Read the story and objectives
6. Click "Begin Quest"
7. Modify the starter code (or use solution from quest data)
8. Click "Run" to see preview
9. Click "Submit" to test
10. Watch XP animation and potential level-up
11. Return to Dashboard to see updated village
12. Check Profile for achievements
13. View Leaderboard rankings

## Development Tips

### Hot Module Replacement (HMR)
Vite provides instant updates when you edit files. No need to refresh!

### Browser DevTools
- Press F12 to open developer tools
- Check Console for any errors
- Use React DevTools extension for debugging

### LocalStorage Data
User data is stored in browser localStorage. To reset:
1. Open DevTools (F12)
2. Go to Application → Local Storage
3. Delete `rpg_user` key
4. Or use "Reset Demo" button in dashboard

### Editing Quests
Quest data is in `src/data/quests.js`. You can:
- Modify existing quests
- Add new quests
- Change XP rewards
- Update test cases

## Performance Notes

- First load may take 2-3 seconds (Monaco Editor loading)
- Subsequent navigation is instant (React Router)
- Code auto-saves every 30 seconds
- All animations run at 60fps
- LocalStorage provides instant data persistence

## Support

For issues or questions:
1. Check browser console for errors
2. Review this setup guide
3. Check README.md for feature documentation
4. Ensure all dependencies installed correctly

## Next Steps

After setup:
1. Complete all 5 quests
2. Unlock all achievements
3. Reach the top of the leaderboard
4. Build your complete pixel village
5. Explore the codebase to understand the architecture

---

**Happy Coding! May your XP be plentiful and your bugs be few! 🎮✨**
