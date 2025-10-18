const dino = document.getElementById("dino");
const obstacle = document.getElementById("obstacle");
const scoreDisplay = document.getElementById("score");
const restartBtn = document.getElementById("restart");

let isJumping = false;
let score = 0;
let gameInterval;
let scoreInterval;
let gameOver = false;

// Jump function
function jump() {
  if (isJumping) return;
  isJumping = true;

  let upInterval = setInterval(() => {
    let dinoTop = parseInt(window.getComputedStyle(dino).getPropertyValue("bottom"));
    if (dinoTop >= 120) {
      clearInterval(upInterval);

      let downInterval = setInterval(() => {
        let dinoTop = parseInt(window.getComputedStyle(dino).getPropertyValue("bottom"));
        if (dinoTop <= 0) {
          clearInterval(downInterval);
          isJumping = false;
        } else {
          dino.style.bottom = dinoTop - 5 + "px";
        }
      }, 20);
    } else {
      dino.style.bottom = dinoTop + 5 + "px";
    }
  }, 20);
}

// Start obstacle movement
function startGame() {
  obstacle.style.right = "-30px";
  obstacle.style.display = "block";

  gameInterval = setInterval(() => {
    let obstacleRight = parseInt(window.getComputedStyle(obstacle).getPropertyValue("right"));
    obstacle.style.right = obstacleRight + 5 + "px";

    if (obstacleRight > 600) {
      obstacle.style.right = "-30px";
    }

    checkCollision();
  }, 20);

  scoreInterval = setInterval(() => {
    if (!gameOver) {
      score++;
      scoreDisplay.textContent = "Score: " + score;
    }
  }, 200);
}

// Collision detection
function checkCollision() {
  let dinoBottom = parseInt(window.getComputedStyle(dino).getPropertyValue("bottom"));
  let dinoLeft = dino.offsetLeft;
  let dinoRight = dinoLeft + dino.offsetWidth;

  let obstacleRight = parseInt(window.getComputedStyle(obstacle).getPropertyValue("right"));
  let obstacleLeft = 600 - obstacleRight - obstacle.offsetWidth;

  if (dinoRight > obstacleLeft && dinoLeft < obstacleLeft + obstacle.offsetWidth && dinoBottom < 40) {
    gameOver = true;
    clearInterval(gameInterval);
    clearInterval(scoreInterval);
    alert("Game Over! Your Score: " + score);
    restartBtn.style.display = "inline-block";
  }
}

// Restart function
restartBtn.addEventListener("click", () => {
  gameOver = false;
  score = 0;
  scoreDisplay.textContent = "Score: 0";
  restartBtn.style.display = "none";
  startGame();
});

// Key listener
document.addEventListener("keydown", event => {
  if (event.code === "Space") {
    jump();
  }
});

// Start game initially
startGame();
