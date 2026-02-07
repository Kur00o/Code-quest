import React, { createContext, useContext, useState, useEffect } from 'react';

const GameContext = createContext();

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within GameProvider');
  }
  return context;
};

const DEMO_USER = {
  username: 'PixelWarrior',
  avatar: 'knight',
  xp: 850,
  level: 5,
  streak: 7,
  lastActive: new Date().toISOString(),
  lives: 3,
  completedQuests: ['html-village', 'css-forest'],
  currentQuest: 'js-mountain',
  questProgress: {
    'js-mountain': 45
  },
  achievements: ['first-quest', 'week-warrior', 'css-master'],
  hintsRemaining: 3
};

const DEMO_LEADERBOARD = [
  { username: 'CodeMaster99', avatar: 'wizard', level: 12, xp: 5420 },
  { username: 'ByteKnight', avatar: 'knight', level: 10, xp: 4200 },
  { username: 'PixelWarrior', avatar: 'knight', level: 5, xp: 850 },
  { username: 'ScriptNinja', avatar: 'ninja', level: 8, xp: 3100 },
  { username: 'DevDragon', avatar: 'dragon', level: 7, xp: 2800 },
  { username: 'CSSQueen', avatar: 'mage', level: 6, xp: 2100 },
  { username: 'JSJedi', avatar: 'warrior', level: 9, xp: 3800 },
  { username: 'HTMLHero', avatar: 'knight', level: 4, xp: 650 },
  { username: 'ReactRanger', avatar: 'archer', level: 11, xp: 4800 },
  { username: 'BugSlayer', avatar: 'warrior', level: 5, xp: 1200 }
];

export const GameProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [leaderboard, setLeaderboard] = useState(DEMO_LEADERBOARD);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [showAchievement, setShowAchievement] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('rpg_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const saveUser = (userData) => {
    localStorage.setItem('rpg_user', JSON.stringify(userData));
    setUser(userData);
  };

  const login = (userData) => {
    saveUser(userData);
    setIsAuthenticated(true);
    playSound('login');
  };

  const logout = () => {
    localStorage.removeItem('rpg_user');
    setUser(null);
    setIsAuthenticated(false);
  };

  const loadDemoUser = () => {
    login(DEMO_USER);
  };

  const calculateXPForLevel = (level) => {
    return Math.floor(100 * Math.pow(level, 1.5));
  };

  const addXP = (amount) => {
    if (!user) return;

    const streakBonus = Math.min(1 + (user.streak * 0.1), 2);
    const totalXP = Math.floor(amount * streakBonus);
    const newXP = user.xp + totalXP;
    const xpNeeded = calculateXPForLevel(user.level);

    let newLevel = user.level;
    let remainingXP = newXP;

    while (remainingXP >= calculateXPForLevel(newLevel)) {
      remainingXP -= calculateXPForLevel(newLevel);
      newLevel++;
      setShowLevelUp(true);
      playSound('levelup');
      setTimeout(() => setShowLevelUp(false), 3000);
    }

    const updatedUser = {
      ...user,
      xp: remainingXP,
      level: newLevel
    };

    saveUser(updatedUser);
    playSound('xp');
    return totalXP;
  };

  const completeQuest = (questId, xpReward) => {
    if (!user) return;

    const updatedUser = {
      ...user,
      completedQuests: [...user.completedQuests, questId],
      currentQuest: null,
      questProgress: {
        ...user.questProgress,
        [questId]: 100
      }
    };

    saveUser(updatedUser);
    addXP(xpReward);
    playSound('quest-complete');
  };

  const updateQuestProgress = (questId, progress) => {
    if (!user) return;

    const updatedUser = {
      ...user,
      questProgress: {
        ...user.questProgress,
        [questId]: progress
      }
    };

    saveUser(updatedUser);
  };

  const useHint = () => {
    if (!user || user.hintsRemaining <= 0) return false;

    const updatedUser = {
      ...user,
      hintsRemaining: user.hintsRemaining - 1
    };

    saveUser(updatedUser);
    playSound('hint');
    return true;
  };

  const loseLife = () => {
    if (!user) return;

    const updatedUser = {
      ...user,
      lives: Math.max(0, user.lives - 1)
    };

    saveUser(updatedUser);
    playSound('damage');
  };

  const unlockAchievement = (achievementId) => {
    if (!user || user.achievements.includes(achievementId)) return;

    const updatedUser = {
      ...user,
      achievements: [...user.achievements, achievementId]
    };

    saveUser(updatedUser);
    setShowAchievement(achievementId);
    playSound('achievement');
    setTimeout(() => setShowAchievement(null), 4000);
  };

  const playSound = (type) => {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    const sounds = {
      'click': { freq: 800, duration: 0.05 },
      'xp': { freq: 1200, duration: 0.1 },
      'levelup': { freq: 1600, duration: 0.3 },
      'quest-complete': { freq: 2000, duration: 0.5 },
      'achievement': { freq: 1800, duration: 0.4 },
      'hint': { freq: 1000, duration: 0.15 },
      'damage': { freq: 200, duration: 0.2 },
      'login': { freq: 1400, duration: 0.2 }
    };

    const sound = sounds[type] || sounds.click;
    oscillator.frequency.value = sound.freq;
    oscillator.type = 'square';

    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + sound.duration);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + sound.duration);
  };

  const resetDemo = () => {
    localStorage.clear();
    window.location.reload();
  };

  const value = {
    user,
    isAuthenticated,
    leaderboard,
    showLevelUp,
    showAchievement,
    login,
    logout,
    loadDemoUser,
    addXP,
    completeQuest,
    updateQuestProgress,
    useHint,
    loseLife,
    unlockAchievement,
    calculateXPForLevel,
    playSound,
    resetDemo
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};
