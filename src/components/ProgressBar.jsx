import { motion } from 'framer-motion';
import './ProgressBar.css';

function ProgressBar({ current, max, label, color = 'purple', showNumbers = true }) {
  const percentage = Math.min((current / max) * 100, 100);

  return (
    <div className="progress-bar-container">
      {label && <div className="progress-label">{label}</div>}
      <div className="progress-bar-outer">
        <motion.div 
          className={`progress-bar-inner ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="progress-shine"></div>
        </motion.div>
        {showNumbers && (
          <div className="progress-text">
            {current} / {max}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProgressBar;
