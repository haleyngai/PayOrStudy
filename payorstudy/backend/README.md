# PayOrStudy Backend

Flask-based API server for the PayOrStudy trivia game. Handles game state, questions, scoring, and hardware commands.

## Features

- **Game State Management**: Tracks scores, current turn, and winner status
- **Question Bank**: Serves multiple-choice questions from JSON file
- **REST API**: Provides endpoints for frontend communication
- **Hardware Integration**: Mock serial communication for Arduino commands
- **Real-time Updates**: Supports polling for live game state updates

## API Endpoints

### GET `/questions`
Returns all available questions from the question bank.

**Response:**
```json
{
  "questions": [...],
  "count": 15
}
```

### GET `/state`
Returns current game state including scores, turn, and winner.

**Response:**
```json
{
  "scores": [5, 3, 8, 2],
  "currentTurn": 2,
  "winner": null,
  "gameOver": false,
  "currentQuestion": {...}
}
```

### POST `/answer`
Submit an answer for the current player.

**Request:**
```json
{
  "player": 0,
  "answer": "A",
  "correct": true
}
```

**Response:**
```json
{
  "message": "Answer processed",
  "correct": true,
  "newTurn": 1,
  "scores": [6, 3, 8, 2]
}
```

### POST `/score`
Manually set a player's score.

**Request:**
```json
{
  "player": 0,
  "score": 10
}
```

### POST `/command`
Send hardware commands (mock implementation).

**Request:**
```json
{
  "cmd": "led",
  "args": {
    "color": "green",
    "action": "on",
    "duration": 2000
  }
}
```

### POST `/reset`
Reset the game state to initial values.

## Installation & Setup

1. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Ensure questions.json exists:**
   The file should contain at least 10 computer science multiple-choice questions.

3. **Run the server:**
   ```bash
   python app.py
   ```

The server will start on `http://localhost:5000` with debug mode enabled.

## Configuration

- **Port**: Default 5000 (configurable in `app.py`)
- **CORS**: Enabled for frontend communication
- **Debug Mode**: Enabled for development
- **Mock Hardware**: Serial commands are mocked and logged to console

## Hardware Integration

The `serial_manager.py` module provides mock hardware communication:

- **LED Control**: Simulate LED lighting effects
- **Display Commands**: Mock LCD/display updates
- **Buzzer**: Simulate sound feedback
- **Motor Control**: Mock motor movements
- **Status Queries**: Return mock hardware status

To enable real hardware communication, modify `SerialManager` to use actual serial ports.

## Game Rules

- **Players**: Up to 4 players (indexed 0-3)
- **Winning Score**: 20 points
- **Turn Order**: Sequential (0 → 1 → 2 → 3 → 0...)
- **Scoring**: +1 point for correct answers
- **Turn Advancement**: Always advances after answer submission

## Development

- **Hot Reload**: Flask debug mode enables automatic reloading
- **Logging**: All hardware commands are logged to console
- **Error Handling**: Comprehensive error responses for API endpoints
- **State Persistence**: Game state is maintained in memory (resets on server restart)

## Troubleshooting

**Common Issues:**

1. **Port 5000 in use**: Change port in `app.py` or kill existing process
2. **Questions not loading**: Check `questions.json` file exists and is valid JSON
3. **CORS errors**: Ensure `flask-cors` is installed and properly configured
4. **Frontend connection**: Verify backend is running on correct port and accessible

**Debug Commands:**
```bash
# Check if port is in use
lsof -i :5000

# Test API endpoints
curl http://localhost:5000/state
curl http://localhost:5000/questions
```


