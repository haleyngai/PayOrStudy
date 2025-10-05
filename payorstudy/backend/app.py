"""
PayOrStudy Backend - Flask API server for the trivia game
Handles game state, questions, scoring, and hardware commands
"""

from flask import Flask, jsonify, request
from flask_cors import CORS
import json
import os
from serial_manager import SerialManager

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend communication

# Game state management
class GameState:
    def __init__(self):
        self.scores = [0, 0, 0, 0]  # 4 players, indexed 0-3
        self.current_turn = 0  # Player index (0-3)
        self.winner = None
        self.game_over = False
        self.questions = []
        self.current_question_index = 0
        
    def load_questions(self):
        """Load questions from JSON file"""
        try:
            with open('questions.json', 'r') as f:
                data = json.load(f)
                self.questions = data.get('questions', [])
                print(f"Loaded {len(self.questions)} questions")
        except FileNotFoundError:
            print("questions.json not found, using empty question list")
            self.questions = []
    
    def get_state(self):
        """Return current game state"""
        return {
            'scores': self.scores,
            'currentTurn': self.current_turn,
            'winner': self.winner,
            'gameOver': self.game_over,
            'currentQuestion': self.questions[self.current_question_index] if self.questions else None
        }
    
    def submit_answer(self, player, answer, is_correct):
        """Handle answer submission and scoring"""
        if self.game_over:
            return {'error': 'Game is already over'}
        
        if player != self.current_turn:
            return {'error': 'Not your turn'}
        
        if is_correct:
            self.scores[player] += 1
            # Check for winner
            if self.scores[player] >= 20:
                self.winner = player
                self.game_over = True
                return {'message': f'Player {player + 1} wins!', 'gameOver': True}
        
        # Switch to next player's turn
        self.current_turn = (self.current_turn + 1) % 4
        
        # Move to next question
        if self.questions:
            self.current_question_index = (self.current_question_index + 1) % len(self.questions)
        
        return {
            'message': 'Answer processed',
            'correct': is_correct,
            'newTurn': self.current_turn,
            'scores': self.scores
        }
    
    def set_score(self, player, score):
        """Manually set a player's score"""
        if 0 <= player <= 3:
            self.scores[player] = score
            # Check if this creates a winner
            if score >= 20:
                self.winner = player
                self.game_over = True
            return {'message': f'Player {player + 1} score set to {score}'}
        return {'error': 'Invalid player index'}

# Initialize game state
game_state = GameState()
serial_manager = SerialManager()

@app.route('/questions', methods=['GET'])
def get_questions():
    """Return all available questions"""
    return jsonify({
        'questions': game_state.questions,
        'count': len(game_state.questions)
    })

@app.route('/state', methods=['GET'])
def get_state():
    """Return current game state (scores, turn, winner)"""
    return jsonify(game_state.get_state())

@app.route('/answer', methods=['POST'])
def submit_answer():
    """Process answer submission"""
    try:
        data = request.get_json()
        player = data.get('player')
        answer = data.get('answer')
        correct = data.get('correct')
        
        # Validate input
        if player is None or answer is None or correct is None:
            return jsonify({'error': 'Missing required fields: player, answer, correct'}), 400
        
        if not (0 <= player <= 3):
            return jsonify({'error': 'Player must be 0-3'}), 400
        
        if answer not in ['A', 'B', 'C', 'D']:
            return jsonify({'error': 'Answer must be A, B, C, or D'}), 400
        
        result = game_state.submit_answer(player, answer, correct)
        return jsonify(result)
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/score', methods=['POST'])
def set_score():
    """Manually set a player's score"""
    try:
        data = request.get_json()
        player = data.get('player')
        score = data.get('score')
        
        if player is None or score is None:
            return jsonify({'error': 'Missing required fields: player, score'}), 400
        
        if not (0 <= player <= 3):
            return jsonify({'error': 'Player must be 0-3'}), 400
        
        if not isinstance(score, int) or score < 0:
            return jsonify({'error': 'Score must be a non-negative integer'}), 400
        
        result = game_state.set_score(player, score)
        return jsonify(result)
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/command', methods=['POST'])
def send_command():
    """Send command to hardware (mock endpoint)"""
    try:
        data = request.get_json()
        cmd = data.get('cmd')
        args = data.get('args', {})
        
        if not cmd:
            return jsonify({'error': 'Missing command'}), 400
        
        result = serial_manager.send_command(cmd, args)
        return jsonify({'message': 'Command sent', 'result': result})
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/reset', methods=['POST'])
def reset_game():
    """Reset the game state"""
    game_state.scores = [0, 0, 0, 0]
    game_state.current_turn = 0
    game_state.winner = None
    game_state.game_over = False
    game_state.current_question_index = 0
    return jsonify({'message': 'Game reset successfully'})

if __name__ == '__main__':
    # Load questions on startup
    game_state.load_questions()
    
    print("Starting PayOrStudy Backend...")
    print("Available endpoints:")
    print("  GET  /questions - Get all questions")
    print("  GET  /state - Get current game state")
    print("  POST /answer - Submit an answer")
    print("  POST /score - Set player score")
    print("  POST /command - Send hardware command")
    print("  POST /reset - Reset game state")
    
    app.run(debug=True, host='0.0.0.0', port=5001)
