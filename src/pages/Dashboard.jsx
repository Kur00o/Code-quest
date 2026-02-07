import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import Navbar from '../components/Navbar';
import ProgressBar from '../components/ProgressBar';
import HeartDisplay from '../components/HeartDisplay';
import { QUESTS, QUEST_ORDER } from '../data/quests';
import './Dashboard.css';

function Dashboard() {
  const { user, calculateXPForLevel, leaderboard, playSound, resetDemo } = useGame();
  const navigate = useNavigate();

  if (!user) return null;

  const xpNeeded = calculateXPForLevel(user.level);
  const completedCount = user.completedQuests.length;
  const totalQuests = QUEST_ORDER.length;
  const projectProgress = Math.floor((completedCount / totalQuests) * 100);

  const getNextQuest = () => {
    for (const questId of QUEST_ORDER) {
      if (!user.completedQuests.includes(questId)) {
        return QUESTS[questId];
      }
    }
    return null;
  };

  const nextQuest = getNextQuest();

  const handleQuestClick = (questId) => {
    playSound('click');
    navigate(`/quest/${questId}`);
  };

  const handleResetDemo = () => {
    if (confirm('Reset demo? This will clear all progress.')) {
      resetDemo();
    }
  };

  return (
    <div className="dashboard-page">
      <Navbar />

      <div className="dashboard-container">
        {/* Hero Section */}
        <motion.div
          className="hero-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="hero-left">
            <motion.div
              className={`character-avatar ${user.avatar} level-${user.level}`}
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <div className="level-badge">{user.level}</div>
            </motion.div>
          </div>

          <div className="hero-right">
            <h1 className="welcome-text">
              Welcome back, <span className="text-gold">{user.username}</span>!
            </h1>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-label">Level</div>
                <div className="stat-value text-gold">{user.level}</div>
              </div>

              <div className="stat-card">
                <div className="stat-label">Quests</div>
                <div className="stat-value text-mint">
                  {completedCount}/{totalQuests}
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-label">Streak</div>
                <div className="stat-value">
                  <motion.span
                    className="streak-flame"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                  >
                    🔥
                  </motion.span>
                  {user.streak}
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-label">Lives</div>
                <div className="stat-value">
                  <HeartDisplay current={user.lives} max={3} />
                </div>
              </div>
            </div>

            <div className="xp-section">
              <ProgressBar
                current={user.xp}
                max={xpNeeded}
                label="Experience Points"
                color="purple"
              />
            </div>
          </div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="content-grid">
          {/* Current Project */}
          <motion.div
            className="project-card card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="card-title">
              <span className="title-icon">🏰</span>
              Build Your Pixel Village
            </h2>

            <div className="project-preview">
              <div className="village-scene">
                {user.completedQuests.includes('html-village') && (
                  <div className="village-building house">🏠</div>
                )}
                {user.completedQuests.includes('css-forest') && (
                  <div className="village-building tree">🌲</div>
                )}
                {user.completedQuests.includes('js-mountain') && (
                  <div className="village-building interactive">✨</div>
                )}
                {user.completedQuests.includes('flexbox-temple') && (
                  <div className="village-building temple">⛩️</div>
                )}
                {user.completedQuests.includes('auth-fortress') && (
                  <div className="village-building fortress">🏰</div>
                )}
                {completedCount === 0 && (
                  <div className="empty-village">Start building your village!</div>
                )}
              </div>
            </div>

            <ProgressBar
              current={projectProgress}
              max={100}
              label="Project Progress"
              color="mint"
              showNumbers={false}
            />

            <div className="project-stats">
              <div className="project-stat">
                <span className="stat-icon">📦</span>
                {completedCount} Components Built
              </div>
              <div className="project-stat">
                <span className="stat-icon">⚡</span>
                {projectProgress}% Complete
              </div>
            </div>

            {user.currentQuest && (
              <button
                className="pixel-button gold"
                onClick={() => handleQuestClick(user.currentQuest)}
              >
                Continue Building
              </button>
            )}
          </motion.div>

          {/* Next Quest */}
          {nextQuest && (
            <motion.div
              className="next-quest-card card"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="card-title">
                <span className="title-icon">⚔️</span>
                Recommended Quest
              </h2>

              <div className="quest-preview">
                <div className="quest-thumbnail">
                  {nextQuest.category === 'HTML' && '📄'}
                  {nextQuest.category === 'CSS' && '🎨'}
                  {nextQuest.category === 'JavaScript' && '⚡'}
                </div>

                <div className="quest-info">
                  <h3 className="quest-title">{nextQuest.title}</h3>
                  <p className="quest-description">{nextQuest.description}</p>

                  <div className="quest-meta">
                    <div className="quest-difficulty">
                      {'⭐'.repeat(nextQuest.difficulty)}
                    </div>
                    <div className="quest-time">⏱️ {nextQuest.estimatedTime}</div>
                    <div className="quest-xp">💎 {nextQuest.xpReward} XP</div>
                  </div>

                  <div className="quest-tags">
                    <span className="tag">{nextQuest.category}</span>
                  </div>
                </div>
              </div>

              <button
                className="pixel-button gold"
                onClick={() => handleQuestClick(nextQuest.id)}
              >
                Start Quest
              </button>
            </motion.div>
          )}

          {/* Sidebar */}
          <motion.div
            className="sidebar"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {/* Mini Leaderboard */}
            <div className="sidebar-card card">
              <h3 className="sidebar-title">
                <span className="title-icon">🏆</span>
                Top Coders
              </h3>

              <div className="mini-leaderboard">
                {leaderboard.slice(0, 5).map((player, index) => (
                  <div
                    key={player.username}
                    className={`leaderboard-item ${
                      player.username === user.username ? 'current-user' : ''
                    }`}
                  >
                    <div className="rank">#{index + 1}</div>
                    <div className={`avatar-sprite small ${player.avatar}`}></div>
                    <div className="player-info">
                      <div className="player-name">{player.username}</div>
                      <div className="player-xp">{player.xp} XP</div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                className="pixel-button"
                onClick={() => {
                  playSound('click');
                  navigate('/leaderboard');
                }}
              >
                View All
              </button>
            </div>

            {/* Daily Bonus */}
            <div className="sidebar-card card bonus-card">
              <h3 className="sidebar-title">
                <span className="title-icon">🎁</span>
                Daily Bonus
              </h3>
              <p className="bonus-text">Complete any quest today for 2x XP!</p>
              <div className="bonus-multiplier">2x</div>
            </div>

            {/* Achievements Preview */}
            <div className="sidebar-card card">
              <h3 className="sidebar-title">
                <span className="title-icon">🏅</span>
                Achievements
              </h3>

              <div className="achievement-preview">
                {user.achievements.slice(0, 3).map((achievement) => (
                  <div key={achievement} className="achievement-badge">
                    {achievement === 'first-quest' && '🎯'}
                    {achievement === 'week-warrior' && '🔥'}
                    {achievement === 'css-master' && '🎨'}
                  </div>
                ))}
                {user.achievements.length === 0 && (
                  <div className="no-achievements">Complete quests to earn badges!</div>
                )}
              </div>

              <button
                className="pixel-button"
                onClick={() => {
                  playSound('click');
                  navigate('/profile');
                }}
              >
                View All
              </button>
            </div>

            {/* Demo Reset */}
            <div className="sidebar-card card">
              <button className="pixel-button" onClick={handleResetDemo}>
                Reset Demo
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
