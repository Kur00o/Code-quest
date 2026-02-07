import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import './Login.css';

const AVATARS = [
  { id: 'knight', name: 'Knight', description: 'Brave and strong' },
  { id: 'wizard', name: 'Wizard', description: 'Wise and magical' },
  { id: 'ninja', name: 'Ninja', description: 'Swift and stealthy' },
  { id: 'mage', name: 'Mage', description: 'Mystical powers' },
  { id: 'warrior', name: 'Warrior', description: 'Fierce fighter' },
  { id: 'archer', name: 'Archer', description: 'Precise and focused' }
];

const QUIZ_QUESTIONS = [
  {
    question: 'What does HTML stand for?',
    options: [
      'Hyper Text Markup Language',
      'High Tech Modern Language',
      'Home Tool Markup Language',
      'Hyperlinks and Text Markup Language'
    ],
    correct: 0
  },
  {
    question: 'Which CSS property controls text size?',
    options: ['text-size', 'font-size', 'text-style', 'font-style'],
    correct: 1
  },
  {
    question: 'What is the correct way to declare a JavaScript variable?',
    options: ['var myVar;', 'variable myVar;', 'v myVar;', 'declare myVar;'],
    correct: 0
  },
  {
    question: 'Which HTML tag is used for the largest heading?',
    options: ['<heading>', '<h6>', '<h1>', '<head>'],
    correct: 2
  },
  {
    question: 'What does CSS stand for?',
    options: [
      'Creative Style Sheets',
      'Cascading Style Sheets',
      'Computer Style Sheets',
      'Colorful Style Sheets'
    ],
    correct: 1
  }
];

function Login() {
  const [step, setStep] = useState('welcome'); // welcome, avatar, quiz, complete
  const [username, setUsername] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const { login, loadDemoUser, playSound } = useGame();

  const handleStart = () => {
    if (username.trim()) {
      setStep('avatar');
      playSound('click');
    }
  };

  const handleAvatarSelect = (avatar) => {
    setSelectedAvatar(avatar);
    playSound('click');
  };

  const handleAvatarConfirm = () => {
    if (selectedAvatar) {
      setStep('quiz');
      playSound('click');
    }
  };

  const handleAnswer = (answerIndex) => {
    if (answerIndex === QUIZ_QUESTIONS[currentQuestion].correct) {
      setScore(score + 1);
      playSound('xp');
    }

    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setStep('complete');
      playSound('quest-complete');
    }
  };

  const handleComplete = () => {
    const level = score >= 4 ? 3 : score >= 2 ? 2 : 1;
    const userData = {
      username,
      avatar: selectedAvatar,
      xp: 0,
      level,
      streak: 1,
      lastActive: new Date().toISOString(),
      lives: 3,
      completedQuests: [],
      currentQuest: null,
      questProgress: {},
      achievements: [],
      hintsRemaining: 3
    };
    login(userData);
  };

  const handleDemoLogin = () => {
    loadDemoUser();
  };

  return (
    <div className="login-page">
      <div className="login-background">
        <div className="stars"></div>
      </div>

      <motion.div
        className="login-container"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {step === 'welcome' && (
          <div className="login-step">
            <motion.h1
              className="game-title"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              RPG CODE QUEST
            </motion.h1>
            <p className="game-subtitle">Begin Your Coding Adventure</p>

            <div className="login-form">
              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleStart()}
                className="username-input"
                maxLength={20}
              />
              <button onClick={handleStart} className="pixel-button gold">
                Start Adventure
              </button>
              <button onClick={handleDemoLogin} className="pixel-button">
                Load Demo
              </button>
            </div>
          </div>
        )}

        {step === 'avatar' && (
          <motion.div
            className="login-step"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className="step-title">Choose Your Avatar</h2>
            <p className="step-subtitle">Select your character for this journey</p>

            <div className="avatar-grid">
              {AVATARS.map((avatar) => (
                <motion.div
                  key={avatar.id}
                  className={`avatar-card ${selectedAvatar === avatar.id ? 'selected' : ''}`}
                  onClick={() => handleAvatarSelect(avatar.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className={`avatar-sprite large ${avatar.id}`}></div>
                  <div className="avatar-name">{avatar.name}</div>
                  <div className="avatar-desc">{avatar.description}</div>
                </motion.div>
              ))}
            </div>

            <button
              onClick={handleAvatarConfirm}
              className="pixel-button gold"
              disabled={!selectedAvatar}
            >
              Continue
            </button>
          </motion.div>
        )}

        {step === 'quiz' && (
          <motion.div
            className="login-step"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className="step-title">Skill Assessment</h2>
            <p className="step-subtitle">
              Question {currentQuestion + 1} of {QUIZ_QUESTIONS.length}
            </p>

            <div className="quiz-card">
              <div className="npc-dialogue">
                <div className="npc-avatar">🧙</div>
                <div className="dialogue-text">
                  {QUIZ_QUESTIONS[currentQuestion].question}
                </div>
              </div>

              <div className="quiz-options">
                {QUIZ_QUESTIONS[currentQuestion].options.map((option, index) => (
                  <motion.button
                    key={index}
                    className="quiz-option"
                    onClick={() => handleAnswer(index)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {option}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {step === 'complete' && (
          <motion.div
            className="login-step"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <h2 className="step-title">Assessment Complete!</h2>
            <p className="step-subtitle">
              You scored {score} out of {QUIZ_QUESTIONS.length}
            </p>

            <div className="result-card">
              <div className={`avatar-sprite large ${selectedAvatar}`}></div>
              <div className="result-text">
                <div className="result-name">{username}</div>
                <div className="result-level">
                  Starting Level: {score >= 4 ? 3 : score >= 2 ? 2 : 1}
                </div>
                <div className="result-desc">
                  {score >= 4
                    ? 'Advanced - You know your stuff!'
                    : score >= 2
                    ? 'Intermediate - Good foundation!'
                    : 'Beginner - Perfect place to start!'}
                </div>
              </div>
            </div>

            <button onClick={handleComplete} className="pixel-button gold">
              Enter the Quest
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

export default Login;
