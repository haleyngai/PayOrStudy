# PayOrStudy Frontend

React + Vite frontend application for the PayOrStudy trivia game. Provides an interactive UI for multiple-choice questions, score tracking, and game management.

## Features

- **Interactive Question Display**: Shows questions with 4 answer options (A/B/C/D)
- **Real-time Scoreboard**: Live updates of player scores and current turn
- **Turn Management**: Visual indicators for whose turn it is
- **Answer Feedback**: Immediate visual and audio feedback for correct/incorrect answers
- **Winner Celebration**: Special screen when a player reaches 20 points
- **Responsive Design**: Works on desktop and mobile devices
- **Game Reset**: Ability to restart the game at any time

## Components

### App.jsx
Main application component that manages:
- Game state synchronization with backend
- Loading and error states
- Winner screen display
- Game reset functionality

### QuestionCard.jsx
Displays questions and handles answer submission:
- Shows current question with 4 multiple-choice options
- Handles answer selection and submission
- Provides immediate feedback (correct/incorrect)
- Shows explanations for answers
- Integrates with hardware feedback (LED, buzzer)

### Scoreboard.jsx
Real-time score tracking and game status:
- Displays all 4 player scores
- Visual progress bars toward winning score (20 points)
- Highlights current player's turn
- Shows winner when game ends
- Provides game statistics

### api.js
Backend communication module:
- Handles all HTTP requests to Flask backend
- Manages error states and retries
- Provides clean API interface for components

## Installation & Setup

1. **Install Node.js dependencies:**
   ```bash
   npm install
   ```

2. **Ensure backend is running:**
   The Flask backend should be running on `http://localhost:5000`

3. **Start the development server:**
   ```bash
   npm run dev
   ```

The application will start on `http://localhost:3000` and automatically open in your browser.

## Available Scripts

- **`npm run dev`**: Start development server with hot reload
- **`npm run build`**: Build production bundle
- **`npm run preview`**: Preview production build locally
- **`npm run lint`**: Run ESLint for code quality

## Game Flow

1. **Loading**: App connects to backend and loads questions
2. **Gameplay**: Players take turns answering questions
3. **Scoring**: Correct answers increment player scores
4. **Turn Management**: Turn automatically advances after each answer
5. **Winner Detection**: Game ends when any player reaches 20 points
6. **Celebration**: Winner screen displays with final scores
7. **Reset**: Players can start a new game

## Styling

The app uses modern CSS with:
- **Gradient backgrounds**: Purple/blue gradient theme
- **Card-based layout**: Clean, modern card design
- **Responsive grid**: Adapts to different screen sizes
- **Smooth animations**: Hover effects and transitions
- **Color-coded feedback**: Green for correct, red for incorrect

## Hardware Integration

The frontend sends hardware commands to the backend for:
- **LED feedback**: Green LED for correct answers, red for incorrect
- **Buzzer sounds**: Success/error sound patterns
- **Display updates**: Mock LCD screen updates
- **Motor control**: Future Arduino motor integration

## Configuration

- **Backend URL**: Configured in `src/api.js` (default: `http://localhost:5000`)
- **Polling Interval**: Game state updates every 2 seconds
- **Winning Score**: Set to 20 points (configurable in backend)
- **Max Players**: Supports up to 4 players

## Browser Compatibility

- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **Mobile Support**: Responsive design works on tablets and phones
- **JavaScript**: Requires ES6+ support

## Development Tips

**Hot Reload**: Changes to components automatically refresh in browser

**API Testing**: Use browser dev tools to monitor network requests

**State Debugging**: Game state is logged to console for debugging

**Error Handling**: Connection errors show user-friendly messages

## Troubleshooting

**Common Issues:**

1. **Backend Connection Failed**: 
   - Ensure Flask backend is running on port 5000
   - Check firewall settings
   - Verify backend is accessible at `http://localhost:5000`

2. **Questions Not Loading**:
   - Check browser network tab for failed requests
   - Verify `questions.json` exists in backend directory
   - Check backend console for errors

3. **Styling Issues**:
   - Clear browser cache
   - Check for CSS conflicts
   - Verify all CSS files are loading

4. **Build Errors**:
   - Delete `node_modules` and run `npm install` again
   - Check Node.js version compatibility
   - Verify all dependencies are installed

**Debug Commands:**
```bash
# Check if frontend is running
curl http://localhost:3000

# Check backend connectivity
curl http://localhost:5000/state

# View browser console for errors
# (Open browser dev tools and check Console tab)
```

## Production Build

To build for production:

```bash
npm run build
```

The built files will be in the `dist/` directory and can be served by any static file server.
