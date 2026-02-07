import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import Navbar from '../components/Navbar';
import { QUESTS } from '../data/quests';
import './QuestDetail.css';

function QuestDetail() {
  const { questId } = useParams();
  const navigate = useNavigate();
  const { user, playSound } = useGame();
  const quest = QUESTS[questId];

  if (!quest) {
    return <div>Quest not found</div>;
  }

  const isCompleted = user.completedQuests.includes(questId);

  const handleBeginQuest = () => {
    playSound('click');
    navigate(`/quest/${questId}/challenge`);
  };

  return (
    <div className="quest-detail-page">
      <Navbar />

      <div className="quest-detail-container">
        <motion.div
          className="quest-detail-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <button className="back-button pixel-button" onClick={() => navigate('/quests')}>
            ← Back
          </button>

          <div className="quest-header-content">
            <h1 className="quest-detail-title">{quest.title}</h1>
            <div className="quest-header-meta">
              <span className="quest-category">{quest.category}</span>
              <span className="quest-difficulty">{'⭐'.repeat(quest.difficulty)}</span>
              <span className="quest-time">⏱️ {quest.estimatedTime}</span>
              <span className="quest-xp-reward">💎 {quest.xpReward} XP</span>
            </div>
          </div>

          {isCompleted && <div className="completed-badge">✓ Completed</div>}
        </motion.div>

        <div className="quest-detail-content">
          <motion.div
            className="quest-story-section"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="section-title">
              <span className="section-icon">📜</span>
              Quest Story
            </h2>

            <div className="npc-dialogue-box">
              <div className="npc-avatar-large">
                {quest.category === 'HTML' && '👴'}
                {quest.category === 'CSS' && '🧙‍♀️'}
                {quest.category === 'JavaScript' && '🧙‍♂️'}
              </div>
              <div className="dialogue-content">
                <div className="dialogue-text">{quest.story}</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="quest-objectives-section"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="section-title">
              <span className="section-icon">🎯</span>
              Learning Objectives
            </h2>

            <div className="objectives-list">
              {quest.objectives.map((objective, index) => (
                <motion.div
                  key={index}
                  className="objective-item"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <div className="objective-checkbox">
                    {isCompleted ? '✓' : '○'}
                  </div>
                  <div className="objective-text">{objective}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="quest-info-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="info-grid">
              <div className="info-card">
                <div className="info-icon">⏱️</div>
                <div className="info-label">Estimated Time</div>
                <div className="info-value">{quest.estimatedTime}</div>
              </div>

              <div className="info-card">
                <div className="info-icon">💎</div>
                <div className="info-label">XP Reward</div>
                <div className="info-value">{quest.xpReward}</div>
              </div>

              <div className="info-card">
                <div className="info-icon">⭐</div>
                <div className="info-label">Difficulty</div>
                <div className="info-value">
                  {quest.difficulty === 1 && 'Beginner'}
                  {quest.difficulty === 2 && 'Easy'}
                  {quest.difficulty === 3 && 'Intermediate'}
                  {quest.difficulty === 4 && 'Advanced'}
                  {quest.difficulty === 5 && 'Expert'}
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon">💡</div>
                <div className="info-label">Hints Available</div>
                <div className="info-value">{quest.hints.length}</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="quest-action-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <button className="pixel-button gold large" onClick={handleBeginQuest}>
              {isCompleted ? 'Replay Quest' : 'Begin Quest'}
            </button>

            {!isCompleted && (
              <div className="quest-warning">
                <span className="warning-icon">⚠️</span>
                Failing this quest will cost you 1 life!
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default QuestDetail;
