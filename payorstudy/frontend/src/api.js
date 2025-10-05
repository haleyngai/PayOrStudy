/**
 * API client for PayOrStudy backend
 * Handles all communication with the Flask backend
 */

const API_BASE_URL = 'http://localhost:5001';

/**
 * Fetch all available questions from the backend
 * @returns {Promise<Object>} Questions data
 */
export const fetchQuestions = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/questions`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching questions:', error);
    throw error;
  }
};

/**
 * Fetch current game state (scores, turn, winner)
 * @returns {Promise<Object>} Game state data
 */
export const fetchGameState = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/state`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching game state:', error);
    throw error;
  }
};

/**
 * Submit an answer for the current player
 * @param {number} player - Player index (0-3)
 * @param {string} answer - Answer choice ('A', 'B', 'C', 'D')
 * @param {boolean} correct - Whether the answer is correct
 * @returns {Promise<Object>} Response from backend
 */
export const submitAnswer = async (player, answer, correct) => {
  try {
    const response = await fetch(`${API_BASE_URL}/answer`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        player,
        answer,
        correct
      })
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error submitting answer:', error);
    throw error;
  }
};

/**
 * Manually set a player's score
 * @param {number} player - Player index (0-3)
 * @param {number} score - New score value
 * @returns {Promise<Object>} Response from backend
 */
export const setPlayerScore = async (player, score) => {
  try {
    const response = await fetch(`${API_BASE_URL}/score`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        player,
        score
      })
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error setting player score:', error);
    throw error;
  }
};

/**
 * Send a command to the hardware (mock endpoint)
 * @param {string} cmd - Command to send
 * @param {Object} args - Command arguments
 * @returns {Promise<Object>} Response from backend
 */
export const sendCommand = async (cmd, args = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}/command`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        cmd,
        args
      })
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error sending command:', error);
    throw error;
  }
};

/**
 * Reset the game state
 * @returns {Promise<Object>} Response from backend
 */
export const resetGame = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/reset`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      }
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error resetting game:', error);
    throw error;
  }
};
