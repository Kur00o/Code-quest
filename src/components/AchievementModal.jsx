import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../context/GameContext';
import './AchievementModal.css';

const ACHIEVEMENTS = {
  'first-quest': { name: 'First Steps', description: 'Complete your first quest', icon: '🎯' },
  'week-warrior': { name: '7-Day Warrior', description: 'Maintain a 7-day streak', icon: '🔥' },
  'css-master': { name: 'CSS Master', description: 'Complete all CSS quests', icon: '🎨' },
  'perfect-score': { name: 'Perfect Score', description: 'Complete a quest without hints', icon: '⭐' },
  'help-others': { name: 'Helpful Hero', description: 'Help 5 peers', icon: '🤝' }
};

function AchievementModal() {
  const { showAchievement } = useGame();
  const achievement = showAchievement ? ACHIEVEMENTS[showAchievement] : null;

  return (
    <AnimatePresence>
      {showAchievement && achievement && (
        <motion.div
          className="achievement-toast"
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        >
          <div className="achievement-icon">{achievement.icon}</div>
          <div className="achievement-content">
            <div className="achievement-title">Achievement Unlocked!</div>
            <div className="achievement-name">{achievement.name}</div>
            <div className="achievement-desc">{achievement.description}</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default AchievementModal;
