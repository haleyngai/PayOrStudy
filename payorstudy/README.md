# PayOrStudy - Trivia Game Prototype

A web-based trivia game with React frontend and Flask backend, designed for computer science education with hardware integration capabilities.

## 🎮 Game Overview

PayOrStudy is a multiplayer trivia game where up to 4 players compete to answer computer science questions. Players take turns answering multiple-choice questions, with correct answers earning points. The first player to reach 20 points wins!

## 🏗️ Architecture

- **Frontend**: React + Vite (Port 3000)
- **Backend**: Python Flask API (Port 5000)
- **Hardware**: Mock Arduino integration (ready for real hardware)

## 📁 Project Structure

```
payorstudy/
├── backend/
│   ├── app.py              # Flask API server
│   ├── serial_manager.py   # Hardware communication (mock)
│   ├── questions.json      # Question bank (15 CS questions)
│   ├── requirements.txt    # Python dependencies
│   └── README.md          # Backend documentation
├── frontend/
│   ├── src/
│   │   ├── App.jsx        # Main application component
│   │   ├── api.js         # Backend API client
│   │   ├── components/
│   │   │   ├── QuestionCard.jsx    # Question display
│   │   │   └── Scoreboard.jsx      # Score tracking
│   │   └── main.jsx       # React entry point
│   ├── package.json       # Node.js dependencies
│   ├── vite.config.js     # Vite configuration
│   └── README.md         # Frontend documentation
└── README.md             # This file
```

## 🚀 Quick Start

### Prerequisites
- Python 3.7+ with pip
- Node.js 16+ with npm
- Git (optional)

### 1. Backend Setup
```bash
cd backend
pip install -r requirements.txt
python app.py
```
Backend will start on `http://localhost:5000`

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend will start on `http://localhost:3000`

### 3. Play the Game
1. Open `http://localhost:3000` in your browser
2. Questions will load automatically
3. Players take turns answering questions
4. First to 20 points wins!

## 🎯 Features

### Game Mechanics
- **Multiplayer**: Up to 4 players
- **Turn-based**: Sequential player turns
- **Scoring**: +1 point for correct answers
- **Winning**: First to 20 points wins
- **Questions**: 15 computer science multiple-choice questions

### User Interface
- **Modern Design**: Gradient backgrounds, card layouts
- **Responsive**: Works on desktop and mobile
- **Real-time Updates**: Live scoreboard and turn indicators
- **Visual Feedback**: Color-coded answer feedback
- **Winner Celebration**: Special end-game screen

### Hardware Integration (Mock)
- **LED Feedback**: Green/red LED simulation
- **Buzzer Sounds**: Success/error sound patterns
- **Display Updates**: Mock LCD screen commands
- **Motor Control**: Ready for Arduino integration

## 🔧 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/questions` | Get all questions |
| GET | `/state` | Get current game state |
| POST | `/answer` | Submit an answer |
| POST | `/score` | Set player score |
| POST | `/command` | Send hardware command |
| POST | `/reset` | Reset game state |

## 🎨 Screenshots

The game features:
- Clean, modern interface with purple/blue gradient theme
- Interactive question cards with hover effects
- Real-time scoreboard with progress bars
- Winner celebration screen
- Responsive design for all devices

## 🛠️ Development

### Backend Development
- Flask with CORS enabled
- In-memory game state
- Mock hardware communication
- Comprehensive error handling

### Frontend Development
- React with hooks
- Vite for fast development
- Component-based architecture
- Modern CSS with animations

### Hardware Integration
The `serial_manager.py` provides mock hardware communication:
- LED control simulation
- Buzzer sound patterns
- Display text updates
- Motor control commands

## 🔮 Future Enhancements

- **Real Arduino Integration**: Replace mock hardware with actual serial communication
- **Question Categories**: Add different subject areas
- **Power-ups**: Special abilities or bonus points
- **Multiplayer Modes**: Team play or tournament brackets
- **Analytics**: Track player performance over time
- **Custom Questions**: User-generated question editor

## 🐛 Troubleshooting

### Backend Issues
- **Port 5000 in use**: Kill existing process or change port
- **Questions not loading**: Check `questions.json` exists
- **CORS errors**: Ensure `flask-cors` is installed

### Frontend Issues
- **Connection failed**: Verify backend is running
- **Build errors**: Delete `node_modules` and reinstall
- **Styling issues**: Clear browser cache

### General Issues
- **Both servers running**: Backend on 5000, Frontend on 3000
- **Firewall blocking**: Allow ports 3000 and 5000
- **Browser compatibility**: Use modern browsers (Chrome, Firefox, Safari, Edge)

## 📝 License

This project is created for educational purposes. Feel free to modify and extend for your own use.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the individual README files in backend/ and frontend/
3. Check browser console for errors
4. Verify both servers are running correctly

---

**Happy Gaming! 🎮**


