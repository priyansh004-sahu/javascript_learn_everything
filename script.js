const boards = document.querySelector(".board");
const blockHeight = 80;
const blockWidth = 80;

const cols = Math.floor(boards.clientWidth / blockWidth);
const rows = Math.floor(boards.clientHeight / blockHeight);

const blocks = [];
const snake = [{x: 1, y: 3}, {x: 1, y: 4}, {x: 1, y: 5}];

for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement("div");
        block.classList.add("block");
        boards.appendChild(block);
        block.innerHTML = `${row}, ${col}`;

        blocks[`${row}-${col}`] = block;
    }
}
