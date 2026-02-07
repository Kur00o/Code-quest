@echo off
echo ========================================
echo RPG CODE QUEST - Starting Development Server
echo ========================================
echo.

echo Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js found!
echo.

echo Installing dependencies...
call npm install

echo.
echo Starting development server...
echo.
echo The app will open at http://localhost:5173
echo Press Ctrl+C to stop the server
echo.

call npm run dev
