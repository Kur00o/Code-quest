import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import Navbar from '../components/Navbar';
import { QUESTS } from '../data/quests';
import './Profile.css';

const ACHIEVEMENTS = {
  'first-quest': { name: 'First Steps', description: 'Complete your first quest', icon: '🎯' },
  'week-warrior': { name: '7-Day Warrior', description: 'Maintain a 7-day streak', icon: '🔥' },
  'css-master': { name: 'CSS Master', description: 'Complete all CSS quests', icon: '🎨' },
  'perfect-score': { name: 'Perfect Score', description: 'Complete a quest without hints', icon: '⭐' },
  'help-others': { name: 'Helpful Hero', description: 'Help 5 peers', icon: '🤝' }
};

function Profile() {
  const { user, calculateXPForLevel } = useGame();

  if (!user) return null;

  const xpNeeded = calculateXPForLevel(user.level);
  const completedQuests = user.completedQuests.map((id) => QUESTS[id]);

  return (
    <div className="profile-page">
      <Navbar />

      <div className="profile-container">
        <motion.div
          className="profile-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className={`profile-avatar ${user.avatar} level-${user.level}`}>
            <div className="profile-level-badge">{user.level}</div>
          </div>

          <div className="profile-info">
            <h1 className="profile-username">{user.username}</h1>
            <div className="profile-title">Level {user.level} Developer</div>

            <div className="profile-stats-row">
              <div className="profile-stat">
                <div className="stat-value text-gold">{user.xp}</div>
                <div className="stat-label">Total XP</div>
              </div>
              <div className="profile-stat">
                <div className="stat-value text-mint">{user.completedQuests.length}</div>
                <div className="stat-label">Quests Done</div>
              </div>
              <div className="profile-stat">
                <div className="stat-value text-blue">{user.streak}</div>
                <div className="stat-label">Day Streak</div>
              </div>
              <div className="profile-stat">
                <div className="stat-value text-purple">{user.achievements.length}</div>
                <div className="stat-label">Achievements</div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="profile-content">
          <motion.div
            className="achievements-section card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="section-title">
              <span className="title-icon">🏅</span>
              Achievements
            </h2>

            <div className="achievements-grid">
              {Object.entries(ACHIEVEMENTS).map(([id, achievement]) => {
                const unlocked = user.achievements.includes(id);
                return (
                  <motion.div
                    key={id}
                    className={`achievement-card ${unlocked ? 'unlocked' : 'locked'}`}
                    whileHover={unlocked ? { scale: 1.05 } : {}}
                  >
                    <div className="achievement-icon-large">{achievement.icon}</div>
                    <div className="achievement-name">{achievement.name}</div>
                    <div className="achievement-description">{achievement.description}</div>
                    {!unlocked && <div className="locked-overlay">🔒</div>}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            className="quests-section card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="section-title">
              <span className="title-icon">⚔️</span>
              Completed Quests
            </h2>

            {completedQuests.length > 0 ? (
              <div className="completed-quests-list">
                {completedQuests.map((quest, index) => (
                  <motion.div
                    key={quest.id}
                    className="completed-quest-item"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    <div className="quest-icon">
                      {quest.category === 'HTML' && '📄'}
                      {quest.category === 'CSS' && '🎨'}
                      {quest.category === 'JavaScript' && '⚡'}
                    </div>
                    <div className="quest-details">
                      <div className="quest-name">{quest.title}</div>
                      <div className="quest-category">{quest.category}</div>
                    </div>
                    <div className="quest-xp-earned">+{quest.xpReward} XP</div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="no-quests">
                <div className="no-quests-icon">🗺️</div>
                <div className="no-quests-text">No quests completed yet. Start your journey!</div>
              </div>
            )}
          </motion.div>

          <motion.div
            className="streak-section card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="section-title">
              <span className="title-icon">🔥</span>
              Streak Calendar
            </h2>

            <div className="streak-display">
              <div className="streak-flame-large">🔥</div>
              <div className="streak-number">{user.streak}</div>
              <div className="streak-label">Day Streak</div>
            </div>

            <div className="streak-calendar">
              {[...Array(30)].map((_, index) => {
                const isActive = index < user.streak;
                return (
                  <div key={index} className={`calendar-day ${isActive ? 'active' : ''}`}>
                    {isActive ? '✓' : ''}
                  </div>
                );
              })}
            </div>

            <div className="streak-milestones">
              <div className={`milestone ${user.streak >= 7 ? 'achieved' : ''}`}>
                <span className="milestone-icon">⚡</span>
                <span className="milestone-text">7 Days</span>
              </div>
              <div className={`milestone ${user.streak >= 14 ? 'achieved' : ''}`}>
                <span className="milestone-icon">🌟</span>
                <span className="milestone-text">14 Days</span>
              </div>
              <div className={`milestone ${user.streak >= 30 ? 'achieved' : ''}`}>
                <span className="milestone-icon">👑</span>
                <span className="milestone-text">30 Days</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="languages-section card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="section-title">
              <span className="title-icon">💻</span>
              Languages Mastered
            </h2>

            <div className="languages-grid">
              <div className="language-badge html">
                <div className="language-icon">📄</div>
                <div className="language-name">HTML</div>
                <div className="language-level">
                  {completedQuests.filter((q) => q.category === 'HTML').length} Quests
                </div>
              </div>

              <div className="language-badge css">
                <div className="language-icon">🎨</div>
                <div className="language-name">CSS</div>
                <div className="language-level">
                  {completedQuests.filter((q) => q.category === 'CSS').length} Quests
                </div>
              </div>

              <div className="language-badge js">
                <div className="language-icon">⚡</div>
                <div className="language-name">JavaScript</div>
                <div className="language-level">
                  {completedQuests.filter((q) => q.category === 'JavaScript').length} Quests
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
