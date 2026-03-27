const boards = document.querySelector(".board");
const startButton = document.querySelector(".start-btn");
const modal = document.querySelector(".modal");
const startGameModal = document.querySelector(".start-game");
const gameOverModal = document.querySelector(".game-over");
const restartButton = document.querySelector(".restart-btn");

const highScoreElement = document.querySelector("#high-score");
const currentScoreElement = document.querySelector("#score");
const timeElement = document.querySelector("#time");

const blockHeight = 50;
const blockWidth = 50;

let highScore = parseInt(localStorage.getItem("highScore")) || 0;
let score = 0;
let time = `00-00`;

highScoreElement.innerText = highScore;

const cols = Math.floor(boards.clientWidth / blockWidth);
const rows = Math.floor(boards.clientHeight / blockHeight);
let intervalId = null;
let timeIntervalId = null;
let food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };


const blocks = [];
const snake = [{ x: 1, y: 3 }]      // the snake is represented as an array of objects, where each object has x and y properties representing the coordinates of a segment of the snake on the board. The first element of the array represents the head of the snake, and the last element represents the tail. In this example, the snake starts with one segment at coordinates (1, 3) on the board.
let direction = "right";


// Create the blocks for the board
for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement("div");
        block.classList.add("block");
        boards.appendChild(block);
        // block.innerHTML = `${row}, ${col}`;

        blocks[`${row}-${col}`] = block;
    }
}

// Render the snake on the board
function render() {

    let head = null;

    blocks[`${food.x}-${food.y}`].classList.add("food");   // add the food class to the block at the coordinates of the food object, which will change its appearance to indicate that it is food for the snake.

    if (direction === "left") {
        head = { x: snake[0].x, y: snake[0].y - 1 };
    } else if (direction === "right") {
        head = { x: snake[0].x, y: snake[0].y + 1 };
    } else if (direction === "up") {
        head = { x: snake[0].x - 1, y: snake[0].y };
    } else if (direction === "down") {
        head = { x: snake[0].x + 1, y: snake[0].y };
    }

    // Check for collision with walls
    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        clearInterval(intervalId);

        modal.style.display = "flex";
        startGameModal.style.display = "none";
        gameOverModal.style.display = "flex";
        return;
    }

    // Check for  food consumption
    if (head.x === food.x && head.y === food.y) {
        blocks[`${food.x}-${food.y}`].classList.remove("food");
        food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };
        blocks[`${food.x}-${food.y}`].classList.add("food");
        snake.unshift(head);

        score += 10;
        currentScoreElement.innerText = score;

        // Update high score if necessary
        if (score > highScore) {
            highScore = score;
            highScoreElement.innerText = highScore;
            localStorage.setItem("highScore", highScore.toString());
            // highScoreElement.innerText = highScore;
        }
    }

    // check collision with itself tail or body
    for (let i = 1; i < snake.length; i++) {
        if (snake[i].x === head.x && snake[i].y === head.y) {
            modal.style.display = "flex";  // show the modal when the game is over
            startGameModal.style.display = "none";  // hide the start game modal
            gameOverModal.style.display = "flex";  // show the game over modal
            clearInterval(intervalId);
            return;
        }
    }


    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill"); ``
    })

    snake.unshift(head);
    snake.pop();

    snake.forEach(segment => {
        console.log(segment);
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
    })
}


// Listen for keydown events to change the direction of the snake
addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" && direction !== "right") {
        direction = "left";
    } else if (event.key === "ArrowRight" && direction !== "left") {
        direction = "right";
    } else if (event.key === "ArrowUp" && direction !== "down") {
        direction = "up";
    } else if (event.key === "ArrowDown" && direction !== "up") {
        direction = "down";
    }
});

// Listen for click event on the start button to start the game
startButton.addEventListener("click", () => {
    modal.style.display = "none";  // hide the modal when the game starts
    intervalId = setInterval(() => {
        render()
    }, 400)
    timeIntervalId = setInterval(() => {
        let [minutes, seconds] = time.split("-").map(Number);
        if(seconds == 59) {
            minutes +=1;
            seconds = 0;
        } else {
            seconds +=1;
        }
        time = `${minutes}-${seconds}`;
        timeElement.innerText = time;
    }, 1000)
});

restartButton.addEventListener("click", resetGame);

// Function to reset the game state and start a new game
function resetGame() {
    // Reset the game state
    modal.style.display = "none";
    snake.length = 0; // Clear the snake array
    snake.push({ x: 3, y: 3 });
    direction = "right";
    food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };
    // Clear the board
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            blocks[`${row}-${col}`].classList.remove("fill", "food");
        }
    }

    score = 0;
    time = `00:00`;
    highScoreElement.innerText = highScore;
    currentScoreElement.innerText = score;
    timeElement.innerText = time;

    // Start the game loop
    intervalId = setInterval(() => {
        render();
    }, 400);

}

