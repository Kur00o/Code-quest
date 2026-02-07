import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import Navbar from '../components/Navbar';
import { QUESTS, QUEST_ORDER } from '../data/quests';
import './QuestMap.css';

function QuestMap() {
  const { user, playSound } = useGame();
  const navigate = useNavigate();

  const isQuestUnlocked = (questId) => {
    const quest = QUESTS[questId];
    if (!quest.prerequisites || quest.prerequisites.length === 0) return true;
    return quest.prerequisites.every((prereq) => user.completedQuests.includes(prereq));
  };

  const isQuestCompleted = (questId) => {
    return user.completedQuests.includes(questId);
  };

  const handleQuestClick = (questId) => {
    if (isQuestUnlocked(questId)) {
      playSound('click');
      navigate(`/quest/${questId}`);
    } else {
      playSound('damage');
    }
  };

  return (
    <div className="quest-map-page">
      <Navbar />

      <div className="quest-map-container">
        <motion.div
          className="map-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="map-title">Quest Map</h1>
          <p className="map-subtitle">Choose your next adventure</p>
        </motion.div>

        <div className="quest-grid">
          {QUEST_ORDER.map((questId, index) => {
            const quest = QUESTS[questId];
            const unlocked = isQuestUnlocked(questId);
            const completed = isQuestCompleted(questId);

            return (
              <motion.div
                key={questId}
                className={`quest-card ${!unlocked ? 'locked' : ''} ${
                  completed ? 'completed' : ''
                }`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => handleQuestClick(questId)}
                whileHover={unlocked ? { scale: 1.05 } : {}}
                whileTap={unlocked ? { scale: 0.95 } : {}}
              >
                {!unlocked && <div className="lock-icon">🔒</div>}
                {completed && <div className="complete-icon">✓</div>}

                <div className="quest-card-thumbnail">
                  {quest.category === 'HTML' && '📄'}
                  {quest.category === 'CSS' && '🎨'}
                  {quest.category === 'JavaScript' && '⚡'}
                </div>

                <div className="quest-card-content">
                  <h3 className="quest-card-title">{quest.title}</h3>
                  <p className="quest-card-description">{quest.description}</p>

                  <div className="quest-card-meta">
                    <div className="quest-card-difficulty">
                      {'⭐'.repeat(quest.difficulty)}
                    </div>
                    <div className="quest-card-xp">💎 {quest.xpReward} XP</div>
                  </div>

                  <div className="quest-card-tags">
                    <span className="quest-tag">{quest.category}</span>
                    <span className="quest-tag">{quest.estimatedTime}</span>
                  </div>

                  {quest.prerequisites && quest.prerequisites.length > 0 && (
                    <div className="quest-prerequisites">
                      Requires: {quest.prerequisites.map((p) => QUESTS[p].title).join(', ')}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default QuestMap;
