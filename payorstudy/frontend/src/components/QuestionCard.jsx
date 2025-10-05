import React, { useState } from 'react';
import { submitAnswer, sendCommand } from '../api.js';

/**
 * QuestionCard component - displays questions and handles answer submission
 */
const QuestionCard = ({ question, currentPlayer, onAnswerSubmitted }) => {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState(null);

  if (!question) {
    return (
      <div className="question-card">
        <div className="no-question">
          <h3>No Question Available</h3>
          <p>Loading questions...</p>
        </div>
      </div>
    );
  }

  const handleAnswerClick = async (answerKey) => {
    if (isSubmitting || showResult) return;
    
    setSelectedAnswer(answerKey);
    setIsSubmitting(true);

    try {
      // Determine if answer is correct
      const isCorrect = answerKey === question.correct;
      
      // Submit answer to backend
      const response = await submitAnswer(currentPlayer, answerKey, isCorrect);
      
      setResult({
        correct: isCorrect,
        selected: answerKey,
        correctAnswer: question.correct,
        explanation: question.explanation,
        response: response
      });
      
      setShowResult(true);
      
      // Send hardware command for feedback
      if (isCorrect) {
        await sendCommand('led', { color: 'green', action: 'on', duration: 2000 });
        await sendCommand('buzzer', { frequency: 1000, duration: 500, pattern: 'success' });
      } else {
        await sendCommand('led', { color: 'red', action: 'on', duration: 2000 });
        await sendCommand('buzzer', { frequency: 500, duration: 1000, pattern: 'error' });
      }
      
      // Notify parent component
      if (onAnswerSubmitted) {
        onAnswerSubmitted(response);
      }
      
    } catch (error) {
      console.error('Error submitting answer:', error);
      setResult({
        correct: false,
        selected: answerKey,
        correctAnswer: question.correct,
        explanation: question.explanation,
        error: 'Failed to submit answer'
      });
      setShowResult(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getAnswerButtonClass = (answerKey) => {
    let baseClass = 'answer-button';
    
    if (showResult) {
      if (answerKey === question.correct) {
        baseClass += ' correct-answer';
      } else if (answerKey === selectedAnswer && answerKey !== question.correct) {
        baseClass += ' incorrect-answer';
      } else {
        baseClass += ' disabled-answer';
      }
    } else if (selectedAnswer === answerKey) {
      baseClass += ' selected-answer';
    }
    
    if (isSubmitting) {
      baseClass += ' submitting';
    }
    
    return baseClass;
  };

  const resetForNextQuestion = () => {
    setSelectedAnswer(null);
    setShowResult(false);
    setResult(null);
  };

  return (
    <div className="question-card">
      <div className="question-header">
        <h3>Question #{question.id}</h3>
        <div className="current-player">
          Player {currentPlayer + 1}'s Turn
        </div>
      </div>
      
      <div className="question-text">
        {question.question}
      </div>
      
      <div className="answer-options">
        {Object.entries(question.options).map(([key, value]) => (
          <button
            key={key}
            className={getAnswerButtonClass(key)}
            onClick={() => handleAnswerClick(key)}
            disabled={isSubmitting || showResult}
          >
            <span className="answer-letter">{key}</span>
            <span className="answer-text">{value}</span>
          </button>
        ))}
      </div>
      
      {showResult && result && (
        <div className="answer-result">
          <div className={`result-message ${result.correct ? 'correct' : 'incorrect'}`}>
            {result.correct ? '✅ Correct!' : '❌ Incorrect!'}
          </div>
          
          {!result.correct && (
            <div className="correct-answer-info">
              <p><strong>Correct Answer:</strong> {question.options[question.correct]}</p>
            </div>
          )}
          
          {question.explanation && (
            <div className="explanation">
              <p><strong>Explanation:</strong> {question.explanation}</p>
            </div>
          )}
          
          {result.response && result.response.gameOver && (
            <div className="game-over-notice">
              <p>🎉 Game Over! Check the scoreboard for the winner!</p>
            </div>
          )}
          
          <button 
            className="next-question-btn"
            onClick={resetForNextQuestion}
          >
            Next Question
          </button>
        </div>
      )}
    </div>
  );
};

export default QuestionCard;
