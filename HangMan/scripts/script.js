const selectors = {
  wordDisplay: document.querySelector(".word-display"),
  guessedText: document.querySelector(".guessed-text b"),
  gameModal: document.querySelector(".game-modal"),
  playAgain: document.querySelector(".play-again"),
  hangman: document.querySelector(".hangman-box img"),
  modalImg: document.querySelector(".game-modal img"),
  timer: document.querySelector(".timer"),
  container: document.querySelector(".keyboard"),
  hintedtext: document.querySelector(".hint-text b")
}

// const wordDisplay = document.querySelector(".word-display");
// const guessedText = document.querySelector(".guessed-text b");
// const gameModal = document.querySelector(".game-modal");
// const playAgain = document.querySelector(".play-again");
// const hangman = document.querySelector(".hangman-box img");
// const modalImg = document.querySelector(".game-modal img");
// const timer = document.querySelector(".timer");
// const container = document.querySelector(".keyboard");

let currentWord, wrongGuesses = 0;
const maxWrongGuesses = 6;
let totalseconds = 60, currentSeconds = totalseconds, timerInterval = null, isPaused = false;

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function updateTimer() {
  selectors.timer.textContent = formatTime(currentSeconds);
}

function startTimer() {
  if (timerInterval) return;
  timerInterval = setInterval(() => {
    if (currentSeconds <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      gameOver(false);
    }
    if (!isPaused) {
      currentSeconds--;
      updateTimer();
    }
  }, 1000);
}

async function getWord() {
  resetGame();
  let data;
  try {
    data = await fetchAndStore();
    if (!data || !data[0] || !data[0].word) throw new Error("No word");
  } catch {
    data = [{ word: "apple", definition: "A fruit that is typically red, green, or yellow." }];
  }
  const { word, definition } = data[0];
  currentWord = word;
  selectors.hintedtext.textContent = definition;
  selectors.wordDisplay.innerHTML = word.split("").map(() => `<li class='letter'></li>`).join(" ");
  startTimer();
}

function resetGame() {
  clearInterval(timerInterval);
  currentSeconds = totalseconds;
  timerInterval = null;
  updateTimer();
  wrongGuesses = 0;
  selectors.hangman.src = `images/hangman-${wrongGuesses}.svg`;
  selectors.wordDisplay.innerHTML = "";
  selectors.guessedText.textContent = `${wrongGuesses} / ${maxWrongGuesses}`;
  selectors.container.querySelectorAll("button").forEach(button => button.disabled = false);
  selectors.gameModal.classList.remove("show");
  selectors.gameModal.style.display = "none";
  isPaused = false;
}

function gameOver(isWin) {
  isPaused = true;
  setTimeout(() => {
    selectors.gameModal.style.display = "flex";
    selectors.gameModal.querySelector("p").innerHTML = `The correct word was: <b>${currentWord.toUpperCase()}</b>`;
    if (isWin) {
      selectors.modalImg.src = "images/victory.gif";
      selectors.modalImg.alt = "Victory";
      selectors.gameModal.querySelector("h4").textContent = "Hurray! You Won!";
      selectors.gameModal.querySelector(".time-taken").textContent = `Time Taken: ${formatTime(totalseconds - currentSeconds)}`;
      selectors.playAgain.textContent = "Play Again";
    } else {
      selectors.modalImg.src = "images/lost.gif";
      selectors.modalImg.alt = "Lost";
      selectors.gameModal.querySelector("h4").textContent = "Game Over!";
      selectors.gameModal.querySelector(".time-taken").textContent = `${(currentSeconds === 0) ? "Time Exceeded!" : "Wrong Guess!"} `;
      selectors.playAgain.textContent = "Try Again"
    }
    selectors.playAgain.onclick = getWord
    selectors.gameModal.classList.add("show");
    selectors.playAgain.focus();
  }, 300);
}

selectors.container.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON" && !e.target.disabled) {
    initGame(e.target, e.target.textContent);
  }
});

document.addEventListener("keydown", (e) => {
  if (selectors.gameModal.classList.contains("show")) return;
  const letter = e.key.toUpperCase();
  if (letter >= 'A' && letter <= 'Z') {
    const button = [...selectors.container.querySelectorAll("button")].find(btn => btn.textContent === letter);
    if (button && !button.disabled) {
      initGame(button, letter)
    }
  }
})

const initGame = (button, letter) => {
  button.disabled = true;
  const letterElements = document.querySelectorAll(".letter");
  let isCorrect = false;
  currentWord.split("").forEach((char, index) => {
    if (char.toUpperCase() === letter) {
      letterElements[index].textContent = char;
      letterElements[index].classList.add("guessed");
      isCorrect = true;
    }
  });
  if (!isCorrect) {
    wrongGuesses++;
    selectors.guessedText.textContent = `${wrongGuesses} / ${maxWrongGuesses}`;
    selectors.hangman.src = `images/hangman-${wrongGuesses}.svg`;
  }

  if (wrongGuesses === maxWrongGuesses) return gameOver(false);
  if ([...letterElements].every(el => el.classList.contains("guessed")))
    return gameOver(true);
}

function createBoard() {
  selectors.container.innerHTML = "";
  for (let i = 65; i <= 90; i++) {
    const button = document.createElement("button");
    button.textContent = String.fromCharCode(i);
    button.setAttribute("aria-label", `Letter ${button.textContent}`);
    selectors.container.appendChild(button);
  }
}
createBoard();
getWord();