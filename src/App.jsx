import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { GameProvider, useGame } from './context/GameContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import QuestMap from './pages/QuestMap';
import QuestDetail from './pages/QuestDetail';
import QuestChallenge from './pages/QuestChallenge';
import Profile from './pages/Profile';
import Leaderboard from './pages/Leaderboard';
import LevelUpModal from './components/LevelUpModal';
import AchievementModal from './components/AchievementModal';

function AppRoutes() {
  const { isAuthenticated } = useGame();

  return (
    <>
      <Routes>
        <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/quests" element={isAuthenticated ? <QuestMap /> : <Navigate to="/login" />} />
        <Route path="/quest/:questId" element={isAuthenticated ? <QuestDetail /> : <Navigate to="/login" />} />
        <Route path="/quest/:questId/challenge" element={isAuthenticated ? <QuestChallenge /> : <Navigate to="/login" />} />
        <Route path="/profile" element={isAuthenticated ? <Profile /> : <Navigate to="/login" />} />
        <Route path="/leaderboard" element={isAuthenticated ? <Leaderboard /> : <Navigate to="/login" />} />
        <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
      </Routes>
      <LevelUpModal />
      <AchievementModal />
    </>
  );
}

function App() {
  return (
    <GameProvider>
      <Router>
        <AppRoutes />
      </Router>
    </GameProvider>
  );
}

export default App;
