const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const highScoreElement = document.getElementById('highScore');
const gameOverScreen = document.getElementById('gameOverScreen');
const finalScoreElement = document.getElementById('finalScore');

//calculo de casillas con canvas
const gridSize = 20;
const tileCount = canvas.width / gridSize;
// fragmentos de la serpiente se parado en tres
let snake = [
  { x: 10, y: 10 },
  { x: 9, y: 10 },
  { x: 8, y: 10 }
];
let food = {};
let dx = 1;
let dy = 0;
let score = 0;
// guardamos el puntaje mas alto en el localStorage
let highScore = localStorage.getItem('snakeHighScore') || 0;
let gameRunning = true;
let gamePaused = false;

highScoreElement.textContent = highScore;

// generar comida de manera aleatoria evitando que este en la serpiente
function generateFood() {
  food = {
    x: Math.floor(Math.random() * tileCount),
    y: Math.floor(Math.random() * tileCount),
  };

  for (let segment of snake) {
    if (segment.x === food.x && segment.y === food.y) {
      generateFood();
      return;
    }
  }
}

// dibujo de la serpiente
function drawGame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Dibujar serpiente sin sombras
  for (let i = 0; i < snake.length; i++) {
    const segment = snake[i];
    ctx.fillStyle = i === 0 ? '#44a08d' : '#4ecdc4';
    ctx.shadowBlur = 0;
    ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 2, gridSize - 2);
  }

  //comida
  ctx.fillStyle = '#ff6b6b';
  ctx.beginPath();
  ctx.arc(
    food.x * gridSize + gridSize / 2,
    food.y * gridSize + gridSize / 2,
    (gridSize - 4) / 2,
    0,
    Math.PI * 2
  );
  ctx.fill();
  ctx.closePath();
}

function moveSnake() {
  if (!gameRunning || gamePaused) return;

  const head = { x: snake[0].x + dx, y: snake[0].y + dy };

  if (
    head.x < 0 || head.x >= tileCount ||
    head.y < 0 || head.y >= tileCount ||
    snake.some(segment => segment.x === head.x && segment.y === head.y)
  ) {
    gameOver();
    return;
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score += 10;
    scoreElement.textContent = score;
    generateFood();

    if (score > highScore) {
      highScore = score;
      highScoreElement.textContent = highScore;
      localStorage.setItem('snakeHighScore', highScore);
    }
  } else {
    snake.pop();
  }
}

function gameOver() {
  gameRunning = false;
  finalScoreElement.textContent = score;
  gameOverScreen.style.display = 'block';
}

function resetGame() {
  snake = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 }
  ];
  dx = 1;
  dy = 0;
  score = 0;
  scoreElement.textContent = score;
  gameRunning = true;
  gamePaused = false;
  gameOverScreen.style.display = 'none';
  generateFood();
}

document.addEventListener('keydown', (e) => {
  if (!gameRunning) return;

  switch (e.key) {
    case 'ArrowUp':
      if (dy !== 1) {
        dx = 0;
        dy = -1;
      }
      break;
    case 'ArrowDown':
      if (dy !== -1) {
        dx = 0;
        dy = 1;
      }
      break;
    case 'ArrowLeft':
      if (dx !== 1) {
        dx = -1;
        dy = 0;
      }
      break;
    case 'ArrowRight':
      if (dx !== -1) {
        dx = 1;
        dy = 0;
      }
      break;
    case ' ':
      gamePaused = !gamePaused;
      break;
  }
});

function gameLoop() {
  moveSnake();
  drawGame();
}

generateFood();
setInterval(gameLoop, 150);