# 🐍 Snake Game

A classic Snake game built with vanilla HTML, CSS, and JavaScript. Navigate the snake to eat food and grow longer while avoiding walls and colliding with yourself!

## 📋 Table of Contents

- [Features](#features)
- [Gameplay](#gameplay)
- [How to Play](#how-to-play)
- [Technical Implementation](#technical-implementation)
- [Project Structure](#project-structure)
- [Controls](#controls)
- [Game Mechanics](#game-mechanics)
- [Scoring System](#scoring-system)

---

## ✨ Features

- **Responsive Design**: Game board automatically adjusts to fit the screen size
- **Score Tracking**: Real-time score display with high score persistence
- **Timer**: Game duration tracking during gameplay
- **High Score Persistence**: High scores saved in browser's localStorage
- **Smooth Animations**: 300ms update interval for smooth snake movement
- **Collision Detection**: Wall collision and self-collision detection
- **Food Generation**: Intelligent food spawning that avoids snake body
- **Modal Interface**: Clean start and game-over screens with backdrop blur effect
- **Cross-Browser Compatible**: Works with all modern browsers

---

## 🎮 Gameplay

The objective is simple:

1. Guide the snake to eat as much food as possible
2. The snake grows longer with each food consumed
3. Avoid hitting the walls or colliding with your own body
4. Game ends when you hit a wall or yourself
5. Try to achieve the highest score possible!

---

## 🕹️ How to Play

1. **Open the game**: Open `index.html` in your web browser
2. **Start the game**: Click the "Start Game" button on the welcome screen
3. **Control the snake**: Use arrow keys or WASD keys to navigate
4. **Eat food**: The green circle is food. Guide the snake to it
5. **Game Over**: The game ends when you collide with a wall or yourself
6. **Restart**: Click "Restart Game" to play again

---

## 🛠️ Technical Implementation

### Core Components

#### 1. **Board Generation** (`createBoxes()`)

- Dynamically calculates grid dimensions based on container size
- Creates a responsive grid of boxes (40px × 40px each)
- Automatically recalculates on window resize
- Stores box references in `blocks` object for quick access

#### 2. **Snake Management**

- **Snake Structure**: Array of objects with `{x, y}` coordinates representing each segment
- **Initial Position**: Snake starts with 3 segments in the center of the board
- **Movement**: Snake moves by adding a new head and removing the tail
- **Rendering**: Uses CSS class `fill` to display snake segments in red

#### 3. **Food System**

- **Generation**: Randomly placed on the grid using `Math.random()`
- **Collision Avoidance**: `isFoodOnSnake()` ensures food doesn't spawn on snake body
- **Visual Display**: Green circular food with centered positioning

#### 4. **Game Loop** (`render()`)

- Runs every 300ms via `setInterval()`
- Handles snake movement based on current direction
- Detects collisions (walls and self)
- Updates score when food is eaten
- Manages food respawning

#### 5. **Collision Detection**

**Wall Collision:**

```javascript
if ((head.y === -1) || (head.x === -1) || (head.x === boxRow) || (head.y === boxCol))
```

- Detects when snake head goes out of bounds

**Self-Collision:**

```javascript
if (snake.slice(0, -1).some(segment => segment.x === newHead.x && segment.y === newHead.y))
```

- Checks if new head position overlaps with body (excluding tail)

#### 6. **Input Handling**

- Listens for arrow keys (↑↓←→) and WASD keys
- Prevents invalid moves (can't go directly opposite to current direction)
- Supports both keyboard input methods

#### 7. **Timer System**

- Tracks game duration in MM:SS format
- Updates every 1 second
- Runs parallel to game loop
- Resets on game restart

#### 8. **Score & High Score**

- **Current Score**: Increments by 1 for each food consumed
- **High Score**: Persisted in browser localStorage
- **Auto-Update**: High score updates automatically if beaten

---

## 📁 Project Structure

```
Snake-Game/
├── index.html          # Main HTML file with game layout and modals
├── script.js           # Game logic and mechanics
├── style.css           # Styling and animations
└── Readme.md           # Documentation (this file)
```

### File Descriptions

**index.html**

- Contains semantic HTML structure
- Game board container
- Info display section (High Score, Score, Time)
- Modal dialogs for start screen and game-over screen

**script.js**

- Complete game logic (340+ lines)
- Board generation and rendering
- Snake movement and collision detection
- Food spawning system
- Event listeners and game state management
- LocalStorage integration for high scores

**style.css**

- CSS Grid layout for responsive game board
- CSS custom properties (variables) for theming
- Dark theme with red/green accents
- Flexbox for alignment
- Modal with backdrop blur effect
- Smooth transitions and hover effects

---

## ⌨️ Controls

| Action       | Keys                        |
| ------------ | --------------------------- |
| Move Up      | `↑` Arrow Key or `W`        |
| Move Down    | `↓` Arrow Key or `S`        |
| Move Right   | `→` Arrow Key or `D`        |
| Move Left    | `←` Arrow Key or `A`        |
| Start Game   | Click "Start Game" button   |
| Restart Game | Click "Restart Game" button |

---

## 🎯 Game Mechanics

### Movement System

- Snake moves continuously in the current direction
- Direction changes are queued from keyboard input
- Movement occurs every 300ms (adjustable for difficulty)

### Growth Mechanic

- When snake eats food, a new segment is added to the head
- Previous head becomes part of the body
- Tail is NOT removed, causing growth

### Game Over Conditions

1. **Wall Collision**: Snake head moves outside grid boundaries
2. **Self-Collision**: Snake head collides with its own body

### Intelligent Food Spawning

- Food position is randomly generated
- If food spawns on snake body, it regenerates
- Food will eventually spawn on empty space

---

## 📊 Scoring System

| Action        | Points                   |
| ------------- | ------------------------ |
| Eat Food      | +1                       |
| Complete Game | Score = Total food eaten |

### Score Persistence

- High score is automatically saved to browser's localStorage
- Persists across browser sessions
- LocalStorage key: `snake-highScore`

---

## 🚀 How to Run

1. Clone or download this repository
2. Navigate to the Snake-Game folder
3. Open `index.html` in your web browser
4. Click "Start Game" and enjoy!

**No build process or dependencies required** - it's pure vanilla JavaScript!

---

## 💾 Browser Compatibility

- ✅ Chrome/Edge (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Any modern browser with ES6 support

---

## 🎓 Learning Concepts

This project demonstrates:

- **DOM Manipulation**: Dynamic element creation and styling
- **Event Handling**: Keyboard input and window resize events
- **Data Structures**: Arrays and objects for game state
- **Game Loop**: Using `setInterval()` for consistent updates
- **Collision Detection**: Math-based boundary checking
- **Web Storage API**: Using localStorage for persistence
- **Responsive Design**: CSS Grid and dynamic calculations
- **Performance Optimization**: Efficient DOM updates and grid caching

---

## 🔧 Future Enhancements

Possible improvements:

- 🎚️ Difficulty levels (adjustable speed)
- 🎯 Multiple game modes
- 🏆 Leaderboard system
- 🎨 Theme customization
- 📱 Mobile touch controls
- 🔊 Sound effects and music
- ⚙️ Game settings menu
- 👻 Obstacles and power-ups

---

## 📄 License

This project is free to use and modify for educational purposes.

---

## Credits

- **Developer:** bMonad

---

**Enjoy the game! 🎮**
