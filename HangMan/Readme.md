# HangMan Game

A modern, interactive Hangman game built with HTML, CSS, and JavaScript. This project features real-time word and definition fetching from public APIs, a timer-based challenge, keyboard and mouse support, and a responsive UI.

## Features

- **Real-Time Quiz Data:**  
  Fetches random words and their definitions from [Datamuse API](https://api.datamuse.com/) and [Free Dictionary API](https://dictionaryapi.dev/) for each round, ensuring a fresh experience every time.

- **Timer-Based Gameplay:**  
  Each game session is limited to 60 seconds. The timer is displayed prominently, and the game ends if time runs out.

- **Keyboard & Mouse Support:**  
  Play using on-screen buttons or your physical keyboard for a seamless experience.

- **Responsive Design:**  
  Works well on both desktop and mobile devices.

- **Visual Feedback:**  
  Animated hangman images and modal dialogs for win/loss states, including the correct answer and time taken.

- **Hint System:**  
  Each word comes with a real dictionary definition as a hint.

## Tools & Technologies Used

- **HTML5**: Markup structure
- **CSS3**: Styling and responsive layout
- **JavaScript (ES6+)**: Game logic, API calls, DOM manipulation
- **APIs**:
  - [Datamuse API](https://api.datamuse.com/) for random word selection
  - [Free Dictionary API](https://dictionaryapi.dev/) for word definitions
- **Google Fonts**: Custom typography

## How to Run Locally

1. **Clone the Repository**

   ```bash
   git clone <your-repo-url>
   cd HangMan

   ```

2. **Directory Structure**

   ```
   HangMan/
   ├── game.html
   ├── style.css
   ├── scripts/
   │   ├── api-call.js
   │   └── script.js
   ├── images/
   │   ├── hangman-0.svg
   │   ├── hangman-1.svg
   │   └── ... (up to hangman-6.svg, victory.gif, lost.gif)
   ```

3. **Run the Game**
   - Open `game.html` in your web browser.

## Developer Notes

- **Keyboard Shortcuts:**  
  You can use your keyboard to guess letters directly.

- **API Fallback:**  
  If the APIs fail, the game falls back to a default word and definition.

- **Customization:**  
  You can add more images or adjust the timer by editing the `script.js` file.

## Credits

- **Developer:** bMonad
- **APIs:** [Datamuse](https://api.datamuse.com/), [Free Dictionary API](https://dictionaryapi.dev/)

---

Enjoy playing and feel free to contribute or suggest improvements! 💕
