import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Editor from '@monaco-editor/react';
import { useGame } from '../context/GameContext';
import Navbar from '../components/Navbar';
import { QUESTS } from '../data/quests';
import './QuestChallenge.css';

function QuestChallenge() {
  const { questId } = useParams();
  const navigate = useNavigate();
  const { user, completeQuest, updateQuestProgress, useHint, loseLife, playSound, unlockAchievement } = useGame();
  const quest = QUESTS[questId];

  const [code, setCode] = useState(quest?.starterCode || '');
  const [output, setOutput] = useState('');
  const [testResults, setTestResults] = useState([]);
  const [showHints, setShowHints] = useState(false);
  const [currentHintIndex, setCurrentHintIndex] = useState(0);
  const [showAIMentor, setShowAIMentor] = useState(false);
  const [aiMessages, setAiMessages] = useState([]);
  const [aiInput, setAiInput] = useState('');
  const [completedTests, setCompletedTests] = useState(0);
  const [showGiveUpModal, setShowGiveUpModal] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      localStorage.setItem(`quest_${questId}_code`, code);
    }, 30000);

    return () => clearInterval(interval);
  }, [code, questId]);

  useEffect(() => {
    const savedCode = localStorage.getItem(`quest_${questId}_code`);
    if (savedCode) {
      setCode(savedCode);
    }
  }, [questId]);

  const runCode = () => {
    playSound('click');
    try {
      const blob = new Blob([code], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      setOutput(url);
    } catch (error) {
      console.error('Error running code:', error);
    }
  };

  const runTests = () => {
    playSound('click');
    const results = quest.tests.map((test) => {
      const passed = test.check(code);
      return {
        name: test.name,
        passed,
        hint: test.hint
      };
    });

    setTestResults(results);
    const passedCount = results.filter((r) => r.passed).length;
    setCompletedTests(passedCount);

    const progress = Math.floor((passedCount / quest.tests.length) * 100);
    updateQuestProgress(questId, progress);

    if (passedCount === quest.tests.length) {
      playSound('quest-complete');
      setTimeout(() => {
        completeQuest(questId, quest.xpReward);
        if (user.completedQuests.length === 0) {
          unlockAchievement('first-quest');
        }
        navigate('/dashboard');
      }, 2000);
    } else {
      playSound('damage');
    }
  };

  const handleHint = () => {
    if (useHint()) {
      setShowHints(true);
      playSound('hint');
    }
  };

  const handleNextHint = () => {
    if (currentHintIndex < quest.hints.length - 1) {
      setCurrentHintIndex(currentHintIndex + 1);
      playSound('hint');
    }
  };

  const handleAIMentor = () => {
    setShowAIMentor(true);
    playSound('click');
    if (aiMessages.length === 0) {
      setAiMessages([
        {
          role: 'ai',
          text: "Hello, brave coder! I'm your AI Mentor. I can help guide you through this quest. What would you like to know?"
        }
      ]);
    }
  };

  const handleAISubmit = () => {
    if (!aiInput.trim()) return;

    const userMessage = { role: 'user', text: aiInput };
    setAiMessages([...aiMessages, userMessage]);

    // Mock AI responses
    const responses = [
      "Great question! Let me guide you with a hint: " + quest.hints[Math.min(currentHintIndex, quest.hints.length - 1)],
      "You're on the right track! Remember to check your syntax carefully.",
      "Think about what the test is asking for. Break it down into smaller steps.",
      "Don't forget to test your code frequently. Small iterations help!",
      "You're doing great! Keep experimenting and you'll get there."
    ];

    const aiResponse = {
      role: 'ai',
      text: responses[Math.floor(Math.random() * responses.length)]
    };

    setTimeout(() => {
      setAiMessages((prev) => [...prev, aiResponse]);
      playSound('hint');
    }, 1000);

    setAiInput('');
  };

  const handleGiveUp = () => {
    setShowGiveUpModal(true);
  };

  const confirmGiveUp = () => {
    loseLife();
    navigate('/dashboard');
  };

  if (!quest) {
    return <div>Quest not found</div>;
  }

  const progress = Math.floor((completedTests / quest.tests.length) * 100);

  return (
    <div className="quest-challenge-page">
      <Navbar />

      <div className="challenge-container">
        <div className="challenge-header">
          <div className="challenge-title-section">
            <h1 className="challenge-title">{quest.title}</h1>
            <div className="challenge-progress">
              <div className="progress-text">
                {completedTests} / {quest.tests.length} Tests Passed
              </div>
              <div className="progress-bar-mini">
                <motion.div
                  className="progress-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  style={{ background: progress === 100 ? 'var(--mint)' : 'var(--blue)' }}
                />
              </div>
            </div>
          </div>

          <div className="challenge-actions">
            <button className="pixel-button" onClick={handleHint} disabled={user.hintsRemaining === 0}>
              💡 Hint ({user.hintsRemaining})
            </button>
            <button className="pixel-button" onClick={handleAIMentor}>
              🤖 AI Mentor
            </button>
            <button className="pixel-button" onClick={handleGiveUp}>
              ❌ Give Up
            </button>
          </div>
        </div>

        <div className="challenge-layout">
          <div className="instructions-panel">
            <h2 className="panel-title">
              <span className="panel-icon">📋</span>
              Instructions
            </h2>

            <div className="instructions-content">
              <div className="instruction-steps">
                {quest.objectives.map((objective, index) => (
                  <div key={index} className="instruction-step">
                    <div className="step-number">{index + 1}</div>
                    <div className="step-text">{objective}</div>
                  </div>
                ))}
              </div>

              {testResults.length > 0 && (
                <div className="test-results">
                  <h3 className="results-title">Test Results</h3>
                  {testResults.map((result, index) => (
                    <div key={index} className={`test-result ${result.passed ? 'passed' : 'failed'}`}>
                      <div className="test-icon">{result.passed ? '✓' : '✗'}</div>
                      <div className="test-info">
                        <div className="test-name">{result.name}</div>
                        {!result.passed && <div className="test-hint">{result.hint}</div>}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="editor-panel">
            <div className="editor-header">
              <span className="editor-title">Code Editor</span>
              <div className="editor-controls">
                <button className="control-button" onClick={runCode}>
                  ▶️ Run
                </button>
                <button className="control-button submit" onClick={runTests}>
                  ✓ Submit
                </button>
              </div>
            </div>

            <div className="editor-wrapper">
              <Editor
                height="400px"
                defaultLanguage="html"
                value={code}
                onChange={(value) => setCode(value || '')}
                theme="vs-dark"
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  lineNumbers: 'on',
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  tabSize: 2
                }}
              />
            </div>

            <div className="preview-section">
              <div className="preview-header">Live Preview</div>
              <div className="preview-frame">
                {output ? (
                  <iframe src={output} title="preview" className="preview-iframe" />
                ) : (
                  <div className="preview-placeholder">Click "Run" to see your code in action!</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hints Modal */}
      <AnimatePresence>
        {showHints && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowHints(false)}
          >
            <motion.div
              className="hint-modal"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="modal-title">💡 Hint {currentHintIndex + 1}</h2>
              <p className="hint-text">{quest.hints[currentHintIndex]}</p>
              <div className="modal-actions">
                {currentHintIndex < quest.hints.length - 1 && (
                  <button className="pixel-button" onClick={handleNextHint}>
                    Next Hint
                  </button>
                )}
                <button className="pixel-button" onClick={() => setShowHints(false)}>
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI Mentor Modal */}
      <AnimatePresence>
        {showAIMentor && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAIMentor(false)}
          >
            <motion.div
              className="ai-mentor-modal"
              initial={{ scale: 0.8, x: 300 }}
              animate={{ scale: 1, x: 0 }}
              exit={{ scale: 0.8, x: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="modal-title">🤖 AI Mentor</h2>

              <div className="ai-chat">
                {aiMessages.map((message, index) => (
                  <div key={index} className={`ai-message ${message.role}`}>
                    <div className="message-avatar">{message.role === 'ai' ? '🤖' : '👤'}</div>
                    <div className="message-text">{message.text}</div>
                  </div>
                ))}
              </div>

              <div className="ai-input-section">
                <input
                  type="text"
                  className="ai-input"
                  placeholder="Ask your mentor..."
                  value={aiInput}
                  onChange={(e) => setAiInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAISubmit()}
                />
                <button className="pixel-button" onClick={handleAISubmit}>
                  Send
                </button>
              </div>

              <button className="pixel-button" onClick={() => setShowAIMentor(false)}>
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Give Up Modal */}
      <AnimatePresence>
        {showGiveUpModal && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="give-up-modal"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            >
              <h2 className="modal-title">⚠️ Give Up Quest?</h2>
              <p className="modal-text">
                Are you sure you want to give up? You'll lose 1 life and return to the dashboard.
              </p>
              <div className="modal-actions">
                <button className="pixel-button" onClick={() => setShowGiveUpModal(false)}>
                  Keep Trying
                </button>
                <button className="pixel-button" onClick={confirmGiveUp}>
                  Give Up
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default QuestChallenge;
