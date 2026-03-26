const boards = document.querySelector(".board");
const blockHeight = 80;
const blockWidth = 80;

const cols = Math.floor(boards.clientWidth / blockWidth);
const rows = Math.floor(boards.clientHeight / blockHeight);
let intervalId = null;

const blocks = [];
const snake = [{x: 1, y: 3}]      // the snake is represented as an array of objects, where each object has x and y properties representing the coordinates of a segment of the snake on the board. The first element of the array represents the head of the snake, and the last element represents the tail. In this example, the snake starts with one segment at coordinates (1, 3) on the board.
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
     snake.forEach(segment => {
        console.log(segment);
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
     })
}

// according to the direction, update the position of the snake
intervalId = setInterval(() => {

    let head = null;
    if(direction === "left") {
        head = {x: snake[0].x, y: snake[0].y - 1};
    }else if(direction === "right") {
        head = {x: snake[0].x, y: snake[0].y + 1};
    } else if(direction === "up") {
        head = {x: snake[0].x - 1, y: snake[0].y};
    } else if(direction === "down") {
        head = {x: snake[0].x + 1, y: snake[0].y};
    }
    
    // Check for collision with walls
    if(head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        alert("Game Over!");
        clearInterval(intervalId);
        return;
    }
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");``
    })

    snake.unshift(head);
    snake.pop();

    render()
}, 600)

// Listen for keydown events to change the direction of the snake
addEventListener("keydown", (event) => {
   if(event.key === "ArrowLeft" && direction !== "right") {
        direction = "left";
    } else if(event.key === "ArrowRight" && direction !== "left") {
        direction = "right";
    } else if(event.key === "ArrowUp" && direction !== "down") {
        direction = "up";
    } else if(event.key === "ArrowDown" && direction !== "up") {
        direction = "down";
    }
});