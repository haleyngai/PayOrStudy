import React, { useState, useEffect } from 'react';
import QuestionCard from './components/QuestionCard.jsx';
import Scoreboard from './components/Scoreboard.jsx';
import { fetchQuestions, fetchGameState, resetGame } from './api.js';
import './App.css';

/**
 * Main App component for PayOrStudy trivia game
 */
function App() {
  const [gameState, setGameState] = useState({
    scores: [0, 0, 0, 0],
    currentTurn: 0,
    winner: null,
    gameOver: false,
    currentQuestion: null
  });
  
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch initial data
  useEffect(() => {
    const loadGameData = async () => {
      try {
        setLoading(true);
        
        // Fetch questions and game state in parallel
        const [questionsData, stateData] = await Promise.all([
          fetchQuestions(),
          fetchGameState()
        ]);
        
        setQuestions(questionsData.questions || []);
        setGameState(stateData);
        setError(null);
        
      } catch (err) {
        console.error('Error loading game data:', err);
        setError('Failed to load game data. Make sure the backend is running on port 5000.');
      } finally {
        setLoading(false);
      }
    };

    loadGameData();
    
    // Set up polling to keep game state in sync
    const interval = setInterval(async () => {
      try {
        const stateData = await fetchGameState();
        setGameState(stateData);
      } catch (err) {
        console.error('Error polling game state:', err);
      }
    }, 2000); // Poll every 2 seconds

    return () => clearInterval(interval);
  }, []);

  const handleAnswerSubmitted = async (response) => {
    // Refresh game state after answer submission
    try {
      const stateData = await fetchGameState();
      setGameState(stateData);
    } catch (err) {
      console.error('Error refreshing game state:', err);
    }
  };

  const handleResetGame = async () => {
    try {
      await resetGame();
      const stateData = await fetchGameState();
      setGameState(stateData);
    } catch (err) {
      console.error('Error resetting game:', err);
    }
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-content">
          <h2>Loading PayOrStudy...</h2>
          <div className="loading-spinner"></div>
          <p>Connecting to backend...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-screen">
        <div className="error-content">
          <h2>❌ Connection Error</h2>
          <p>{error}</p>
          <button 
            className="retry-button"
            onClick={() => window.location.reload()}
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  if (gameState.gameOver) {
    return (
      <div className="app">
        <div className="game-header">
          <h1 className="game-title">PayOrStudy</h1>
          <p className="game-subtitle">Computer Science Trivia Game</p>
        </div>
        
        <div className="winner-screen">
          <h2 className="winner-title">🎉 Congratulations! 🎉</h2>
          <div className="winner-message">
            Player {gameState.winner + 1} has won the game!
          </div>
          <div className="final-scores">
            <h3>Final Scores:</h3>
            <div className="final-score-list">
              {gameState.scores.map((score, index) => (
                <div 
                  key={index} 
                  className={`final-score ${index === gameState.winner ? 'winner' : ''}`}
                >
                  Player {index + 1}: {score} points
                  {index === gameState.winner && <span className="winner-crown">👑</span>}
                </div>
              ))}
            </div>
          </div>
          <button 
            className="reset-button"
            onClick={handleResetGame}
          >
            Play Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="game-header">
        <h1 className="game-title">PayOrStudy</h1>
        <p className="game-subtitle">Computer Science Trivia Game</p>
      </div>
      
      <div className="game-content">
        <div className="question-section">
          <QuestionCard 
            question={gameState.currentQuestion}
            currentPlayer={gameState.currentTurn}
            onAnswerSubmitted={handleAnswerSubmitted}
          />
        </div>
        
        <div className="scoreboard-section">
          <Scoreboard 
            scores={gameState.scores}
            currentTurn={gameState.currentTurn}
            winner={gameState.winner}
            gameOver={gameState.gameOver}
          />
          
          <div className="game-controls">
            <button 
              className="reset-game-btn"
              onClick={handleResetGame}
            >
              Reset Game
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
