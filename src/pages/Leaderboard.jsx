import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import Navbar from '../components/Navbar';
import './Leaderboard.css';

function Leaderboard() {
  const { user, leaderboard } = useGame();
  const [view, setView] = useState('global'); // global or friends

  const sortedLeaderboard = [...leaderboard].sort((a, b) => b.xp - a.xp);

  return (
    <div className="leaderboard-page">
      <Navbar />

      <div className="leaderboard-container">
        <motion.div
          className="leaderboard-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="leaderboard-title">🏆 Leaderboard</h1>
          <p className="leaderboard-subtitle">Compete with the best coders</p>

          <div className="view-toggle">
            <button
              className={`toggle-button ${view === 'global' ? 'active' : ''}`}
              onClick={() => setView('global')}
            >
              Global
            </button>
            <button
              className={`toggle-button ${view === 'friends' ? 'active' : ''}`}
              onClick={() => setView('friends')}
            >
              Friends
            </button>
          </div>
        </motion.div>

        <motion.div
          className="leaderboard-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {/* Top 3 Podium */}
          <div className="podium">
            {sortedLeaderboard.slice(0, 3).map((player, index) => {
              const position = index + 1;
              const isCurrentUser = player.username === user?.username;

              return (
                <motion.div
                  key={player.username}
                  className={`podium-place place-${position} ${isCurrentUser ? 'current-user' : ''}`}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  style={{ order: position === 1 ? 2 : position === 2 ? 1 : 3 }}
                >
                  <div className="podium-rank">
                    {position === 1 && '👑'}
                    {position === 2 && '🥈'}
                    {position === 3 && '🥉'}
                  </div>

                  <div className={`podium-avatar ${player.avatar}`}></div>

                  <div className="podium-username">{player.username}</div>
                  <div className="podium-level">Level {player.level}</div>
                  <div className="podium-xp">{player.xp.toLocaleString()} XP</div>

                  <div className={`podium-stand stand-${position}`}>
                    <div className="stand-number">{position}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Rest of Leaderboard */}
          <div className="leaderboard-list">
            {sortedLeaderboard.slice(3).map((player, index) => {
              const position = index + 4;
              const isCurrentUser = player.username === user?.username;

              return (
                <motion.div
                  key={player.username}
                  className={`leaderboard-row ${isCurrentUser ? 'current-user' : ''}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                >
                  <div className="row-rank">#{position}</div>

                  <div className={`row-avatar ${player.avatar}`}></div>

                  <div className="row-info">
                    <div className="row-username">{player.username}</div>
                    <div className="row-level">Level {player.level}</div>
                  </div>

                  <div className="row-xp">{player.xp.toLocaleString()} XP</div>

                  {isCurrentUser && <div className="you-badge">YOU</div>}
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* User Position Card */}
        {user && (
          <motion.div
            className="user-position-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <div className="position-label">Your Position</div>
            <div className="position-content">
              <div className="position-rank">
                #{sortedLeaderboard.findIndex((p) => p.username === user.username) + 1}
              </div>
              <div className={`position-avatar ${user.avatar}`}></div>
              <div className="position-info">
                <div className="position-username">{user.username}</div>
                <div className="position-stats">
                  Level {user.level} • {user.xp} XP
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default Leaderboard;
