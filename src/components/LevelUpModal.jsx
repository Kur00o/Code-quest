import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../context/GameContext';
import './LevelUpModal.css';

function LevelUpModal() {
  const { showLevelUp, user } = useGame();

  return (
    <AnimatePresence>
      {showLevelUp && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="level-up-modal"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{ type: 'spring', duration: 0.8 }}
          >
            <motion.div
              className="level-up-content"
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                repeat: Infinity,
                duration: 0.5
              }}
            >
              <div className="level-up-title">LEVEL UP!</div>
              <div className="level-up-number">{user?.level}</div>
              <div className="level-up-subtitle">New Power Unlocked!</div>
            </motion.div>
            <div className="confetti">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="confetti-piece"
                  initial={{ 
                    x: 0, 
                    y: 0,
                    opacity: 1
                  }}
                  animate={{ 
                    x: (Math.random() - 0.5) * 400,
                    y: Math.random() * 400,
                    opacity: 0,
                    rotate: Math.random() * 360
                  }}
                  transition={{ duration: 1.5 }}
                  style={{
                    background: ['#FFD700', '#00D9A3', '#00B8D4', '#6C5CE7'][i % 4]
                  }}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default LevelUpModal;
