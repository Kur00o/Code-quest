import { motion } from 'framer-motion';
import './HeartDisplay.css';

function HeartDisplay({ current, max = 3 }) {
  return (
    <div className="heart-display">
      {[...Array(max)].map((_, index) => (
        <motion.div
          key={index}
          className={`heart ${index < current ? 'full' : 'empty'}`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.2 }}
        >
          {index < current ? '♥' : '♡'}
        </motion.div>
      ))}
    </div>
  );
}

export default HeartDisplay;
