import React from 'react';

/**
 * Scoreboard component - displays current scores and game status
 */
const Scoreboard = ({ scores, currentTurn, winner, gameOver }) => {
  const maxScore = Math.max(...scores);
  const winningScore = 20;

  const getPlayerClass = (playerIndex) => {
    let baseClass = 'player-score';
    
    if (gameOver && winner === playerIndex) {
      baseClass += ' winner';
    } else if (currentTurn === playerIndex && !gameOver) {
      baseClass += ' current-turn';
    }
    
    return baseClass;
  };

  const getScoreBarWidth = (score) => {
    return Math.min((score / winningScore) * 100, 100);
  };

  return (
    <div className="scoreboard">
      <div className="scoreboard-header">
        <h3>Scoreboard</h3>
        {gameOver ? (
          <div className="game-status game-over">
            🏆 Game Over!
          </div>
        ) : (
          <div className="game-status">
            Player {currentTurn + 1}'s Turn
          </div>
        )}
      </div>
      
      <div className="players-container">
        {scores.map((score, index) => (
          <div key={index} className={getPlayerClass(index)}>
            <div className="player-info">
              <div className="player-name">
                Player {index + 1}
                {gameOver && winner === index && (
                  <span className="winner-badge">👑</span>
                )}
                {currentTurn === index && !gameOver && (
                  <span className="turn-indicator">🎯</span>
                )}
              </div>
              <div className="player-score-value">
                {score} / {winningScore}
              </div>
            </div>
            
            <div className="score-bar-container">
              <div 
                className="score-bar"
                style={{ width: `${getScoreBarWidth(score)}%` }}
              ></div>
              {score >= winningScore && (
                <div className="winning-line"></div>
              )}
            </div>
            
            <div className="score-percentage">
              {Math.round((score / winningScore) * 100)}%
            </div>
          </div>
        ))}
      </div>
      
      {gameOver && (
        <div className="winner-announcement">
          <div className="winner-text">
            🎉 Player {winner + 1} Wins! 🎉
          </div>
          <div className="winner-score">
            Final Score: {scores[winner]} points
          </div>
        </div>
      )}
      
      <div className="game-info">
        <div className="info-item">
          <strong>Target:</strong> {winningScore} points to win
        </div>
        <div className="info-item">
          <strong>Leader:</strong> Player {scores.indexOf(maxScore) + 1} ({maxScore} pts)
        </div>
      </div>
    </div>
  );
};

export default Scoreboard;
