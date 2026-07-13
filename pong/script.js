// Game Variables
const gameBoard = document.getElementById('gameBoard');
const ball = document.getElementById('ball');
const leftPaddle = document.getElementById('leftPaddle');
const rightPaddle = document.getElementById('rightPaddle');
const playerScoreDisplay = document.getElementById('playerScore');
const computerScoreDisplay = document.getElementById('computerScore');

// Game Constants
const BOARD_WIDTH = gameBoard.offsetWidth;
const BOARD_HEIGHT = gameBoard.offsetHeight;
const PADDLE_WIDTH = 15;
const PADDLE_HEIGHT = 120;
const BALL_SIZE = 15;
const PADDLE_SPEED = 6;
const BALL_SPEED = 5;

// Game State
let gameState = {
    playerScore: 0,
    computerScore: 0,
    ballX: BOARD_WIDTH / 2 - BALL_SIZE / 2,
    ballY: BOARD_HEIGHT / 2 - BALL_SIZE / 2,
    ballSpeedX: BALL_SPEED,
    ballSpeedY: BALL_SPEED,
    leftPaddleY: BOARD_HEIGHT / 2 - PADDLE_HEIGHT / 2,
    rightPaddleY: BOARD_HEIGHT / 2 - PADDLE_HEIGHT / 2,
};

// Input Handling
const keys = {};

document.addEventListener('keydown', (e) => {
    keys[e.key] = true;
});

document.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

// Mouse Movement for Left Paddle
document.addEventListener('mousemove', (e) => {
    const rect = gameBoard.getBoundingClientRect();
    const mouseY = e.clientY - rect.top;
    
    // Keep paddle within bounds
    gameState.leftPaddleY = Math.max(0, Math.min(mouseY - PADDLE_HEIGHT / 2, BOARD_HEIGHT - PADDLE_HEIGHT));
});

// Update Game State
function updateGameState() {
    // Move ball
    gameState.ballX += gameState.ballSpeedX;
    gameState.ballY += gameState.ballSpeedY;

    // Ball collision with top and bottom walls
    if (gameState.ballY <= 0 || gameState.ballY >= BOARD_HEIGHT - BALL_SIZE) {
        gameState.ballSpeedY = -gameState.ballSpeedY;
        gameState.ballY = Math.max(0, Math.min(gameState.ballY, BOARD_HEIGHT - BALL_SIZE));
    }

    // Ball collision with left paddle
    if (
        gameState.ballX <= 40 + PADDLE_WIDTH &&
        gameState.ballY + BALL_SIZE >= gameState.leftPaddleY &&
        gameState.ballY <= gameState.leftPaddleY + PADDLE_HEIGHT
    ) {
        gameState.ballSpeedX = -gameState.ballSpeedX;
        gameState.ballX = 40 + PADDLE_WIDTH;

        // Add angle based on where ball hits paddle
        const hitPos = (gameState.ballY + BALL_SIZE / 2 - gameState.leftPaddleY) / PADDLE_HEIGHT;
        gameState.ballSpeedY += (hitPos - 0.5) * 4;
    }

    // Ball collision with right paddle
    if (
        gameState.ballX + BALL_SIZE >= BOARD_WIDTH - 40 - PADDLE_WIDTH &&
        gameState.ballY + BALL_SIZE >= gameState.rightPaddleY &&
        gameState.ballY <= gameState.rightPaddleY + PADDLE_HEIGHT
    ) {
        gameState.ballSpeedX = -gameState.ballSpeedX;
        gameState.ballX = BOARD_WIDTH - 40 - PADDLE_WIDTH - BALL_SIZE;

        // Add angle based on where ball hits paddle
        const hitPos = (gameState.ballY + BALL_SIZE / 2 - gameState.rightPaddleY) / PADDLE_HEIGHT;
        gameState.ballSpeedY += (hitPos - 0.5) * 4;
    }

    // Ball out of bounds (left side)
    if (gameState.ballX < 0) {
        gameState.computerScore++;
        resetBall();
    }

    // Ball out of bounds (right side)
    if (gameState.ballX > BOARD_WIDTH) {
        gameState.playerScore++;
        resetBall();
    }

    // Player paddle movement with arrow keys
    if (keys['ArrowUp']) {
        gameState.leftPaddleY = Math.max(0, gameState.leftPaddleY - PADDLE_SPEED);
    }
    if (keys['ArrowDown']) {
        gameState.leftPaddleY = Math.min(BOARD_HEIGHT - PADDLE_HEIGHT, gameState.leftPaddleY + PADDLE_SPEED);
    }

    // Computer AI for right paddle
    const computerCenter = gameState.rightPaddleY + PADDLE_HEIGHT / 2;
    const ballCenter = gameState.ballY + BALL_SIZE / 2;
    const difficulty = 3; // Adjust this for AI difficulty

    if (computerCenter < ballCenter - 35) {
        gameState.rightPaddleY = Math.min(BOARD_HEIGHT - PADDLE_HEIGHT, gameState.rightPaddleY + difficulty);
    } else if (computerCenter > ballCenter + 35) {
        gameState.rightPaddleY = Math.max(0, gameState.rightPaddleY - difficulty);
    }

    // Limit ball speed
    const maxSpeed = BALL_SPEED * 1.5;
    gameState.ballSpeedY = Math.max(-maxSpeed, Math.min(maxSpeed, gameState.ballSpeedY));
}

// Reset Ball to Center
function resetBall() {
    gameState.ballX = BOARD_WIDTH / 2 - BALL_SIZE / 2;
    gameState.ballY = BOARD_HEIGHT / 2 - BALL_SIZE / 2;
    gameState.ballSpeedX = (Math.random() > 0.5 ? 1 : -1) * BALL_SPEED;
    gameState.ballSpeedY = (Math.random() * 2 - 1) * BALL_SPEED;
}

// Render Game
function render() {
    // Update ball position
    ball.style.left = gameState.ballX + 'px';
    ball.style.top = gameState.ballY + 'px';

    // Update paddle positions
    leftPaddle.style.top = gameState.leftPaddleY + 'px';
    rightPaddle.style.top = gameState.rightPaddleY + 'px';

    // Update scores
    playerScoreDisplay.textContent = gameState.playerScore;
    computerScoreDisplay.textContent = gameState.computerScore;
}

// Game Loop
function gameLoop() {
    updateGameState();
    render();
    requestAnimationFrame(gameLoop);
}

// Handle Window Resize
window.addEventListener('resize', () => {
    // Update board dimensions when window resizes
    // Note: This is a simple approach; a more robust solution would recalculate all positions
    console.log('Window resized - consider refreshing for best results');
});

// Start the game
gameLoop();
