const boxSize = 40;
let previousGridSize = 0;
const board = document.querySelector('.board');
const section = board.closest('section');
const infos = section.querySelector('.infos');
const modal = document.querySelector(".modal");
const startModal = document.querySelector(".start-game");
const startButton = document.querySelector(".btn-start");
const restartModal = document.querySelector(".game-over");
const restartButton = document.querySelector(".btn-restart");
const highScoreEle = document.querySelector("#high-score");
const scoreEle = document.querySelector("#score");
const timeEle = document.querySelector("#time");

let highScore = parseInt(localStorage.getItem('snake-highScore')) || 0;
let score = 0;
let time = `00:00`;

let boxCol;
let boxRow;

const blocks = [];
const snake = [];
let moveDir = 'right';
let foodPos;
let intervalId = null;
let timerIntervalId = null;

addEventListener("keydown", (e) => {
  if ((e.key === 'ArrowUp' || e.key === 'W' || e.key === 'w') && moveDir !== 'down') moveDir = 'up';
  if ((e.key === 'ArrowDown' || e.key === 'S' || e.key === 's') && moveDir !== 'up') moveDir = 'down';
  if ((e.key === 'ArrowRight' || e.key === 'D' || e.key === 'd') && moveDir !== 'left') moveDir = 'right';
  if ((e.key === 'ArrowLeft' || e.key === 'A' || e.key === 'a') && moveDir !== 'right') moveDir = 'left';
});

//Check for food spawning on snake body
function isFoodOnSnake() {
  return snake.some(segment => segment.x === foodPos.x && segment.y === foodPos.y);
}

//Snake start position
function snakePos() {
  const startRow = Math.floor(boxRow / 2 - 1);
  const startCol = Math.floor(boxCol / 2 - 4);
  [0, 1, 2].map((i) => {
    snake.push({ x: startRow, y: startCol + i })
  });
}

//Add Food
function addFood() {
  do {
    foodPos = { x: Math.floor(Math.random() * boxRow), y: Math.floor(Math.random() * boxCol) };
  } while (isFoodOnSnake());

  blocks[`${foodPos.x}-${foodPos.y}`]?.classList.add("food");
}

/* --- Create Board ---*/
function createBoxes() {

  if (!board || !section) return;

  scoreEle.innerText = score;
  highScoreEle.innerText = highScore;
  timeEle.innerText = time;

  const sectionHeight = section.clientHeight;
  const infosHeight = infos.clientHeight;
  const gap = parseInt(getComputedStyle(section).gap) || 0;
  const padding = parseInt(getComputedStyle(section).paddingTop) || 0;

  const availableHeight = sectionHeight - infosHeight - gap - (padding * 2);
  const availableWidth = board.clientWidth;
  boxCol = Math.floor(availableWidth / boxSize);
  boxRow = Math.floor(availableHeight / boxSize);
  const numOfBox = boxRow * boxCol;

  snake.length = 0;
  snakePos();

  if (numOfBox === previousGridSize && board.children.length === numOfBox) {
    return;
  }

  previousGridSize = numOfBox;
  board.innerHTML = '';

  //Render Snake
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < boxRow; i++) {
    for (let j = 0; j < boxCol; j++) {
      const box = document.createElement('span');
      box.classList.add('box');
      box.id = `box-${i}-${j}`;
      fragment.appendChild(box);

      blocks[`${i}-${j}`] = box;
    }
  }
  board.appendChild(fragment);

  // Render Food
  addFood();
}

function handleResize() {
  createBoxes();
}

/* --- Resize Board as per screen size ---*/
window.addEventListener('resize', handleResize);
requestAnimationFrame(createBoxes);

/* --- Render Snake Helper methods---*/

function addSnakeBox() {
  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`]?.classList.add('fill');
  });
}
function removeSnakeBox() {
  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`]?.classList.remove('fill');
  });
}

//Timer
function timer() {
  let [min, sec] = time.split(":").map(Number);

  if (sec === 59) {
    min += 1;
    sec = 0;
  } else sec += 1;

  time = `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  timeEle.innerText = time;
}

/* --- Render Snake ---*/
function render() {
  const head = snake[snake?.length - 1];

  if (head.x === foodPos.x && head.y === foodPos.y) {
    blocks[`${foodPos.x}-${foodPos.y}`]?.classList.remove("food");
    snake.unshift(foodPos);
    addFood();
    score += 1;
    scoreEle.innerText = score;
    if (score > highScore) {
      highScore = score;
      highScoreEle.innerText = highScore;
      localStorage.setItem("snake-highScore", highScore);
    }
  }

  //Render Snake
  removeSnakeBox();

  //Check wall collision
  if ((head.y === -1) || (head.x === -1) || (head.x === boxRow) || (head.y === boxCol)) {
    addSnakeBox();
    modal.style.display = "flex";
    startModal.style.display = "none";
    restartModal.style.display = "flex";
    clearInterval(intervalId);
    clearInterval(timerIntervalId);
    return;
  }

  //Move snake and check self-collision
  let newHead;
  if (moveDir.toUpperCase() === "UP") {
    newHead = { x: head.x - 1, y: head.y };
  } else if (moveDir.toUpperCase() === "DOWN") {
    newHead = { x: head.x + 1, y: head.y };
  } else if (moveDir.toUpperCase() === "RIGHT") {
    newHead = { x: head.x, y: head.y + 1 };
  } else if (moveDir.toUpperCase() === "LEFT") {
    newHead = { x: head.x, y: head.y - 1 };
  }

  //Check self-collision (against body excluding tail)
  if (snake.slice(0, -1).some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
    addSnakeBox();
    modal.style.display = "flex";
    startModal.style.display = "none";
    restartModal.style.display = "flex";
    clearInterval(intervalId);
    clearInterval(timerIntervalId);
    return;
  }

  snake.push(newHead);
  snake.shift();
  addSnakeBox();
}

/* --- Start Game ---*/
startButton.addEventListener('click', () => {
  modal.style.display = "none";
  intervalId = setInterval(() => render(), 300);

  timerIntervalId = setInterval(() => timer(), 1000);
});

/* --- Restart Game ---*/
restartButton.addEventListener('click', restartGame);

function restartGame() {
  blocks[`${foodPos.x}-${foodPos.y}`]?.classList.remove("food");
  removeSnakeBox();
  modal.style.display = "none";
  clearInterval(timerIntervalId);
  snake.length = 0;
  score = 0;
  scoreEle.innerText = score;
  time = `00:00`;
  timeEle.innerText = time;
  highScore = parseInt(localStorage.getItem('snake-highScore')) || 0;
  highScoreEle.innerText = highScore;
  snakePos();
  addFood();
  moveDir = 'right';
  intervalId = setInterval(() => render(), 300);
  timerIntervalId = setInterval(() => timer(), 1000);
}
