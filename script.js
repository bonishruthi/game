const rows = 6;
const cols = 7;
let currentPlayer = "Red"; 
let gameOver = false;
let board = []; 

const boardElement = document.getElementById("board");
const statusElement = document.getElementById("status");
const resetButton = document.getElementById("reset-btn");

function startGame() {
    board = [];
    boardElement.innerHTML = ""; 
    gameOver = false;
    currentPlayer = "Red";
    statusElement.innerText = "Red Player's Turn";
    statusElement.style.color = "#ff3b3b";

    for (let r = 0; r < rows; r++) {
        let rowArray = [];
        for (let c = 0; c < cols; c++) {
            rowArray.push(null); 
            const slot = document.createElement("div");
            slot.classList.add("slot");
            slot.dataset.row = r;
            slot.dataset.col = c;
            slot.addEventListener("click", handleSlotClick);
            boardElement.appendChild(slot);
        }
        board.push(rowArray);
    }
}

function handleSlotClick(event) {
    if (gameOver) return; 
    const col = parseInt(event.target.dataset.col);
    for (let r = rows - 1; r >= 0; r--) {
        if (board[r][col] === null) {
            board[r][col] = currentPlayer;
            const targetSlot = document.querySelector(`.slot[data-row='${r}'][data-col='${col}']`);
            if (currentPlayer === "Red") {
                targetSlot.classList.add("red-piece");
            } else {
                targetSlot.classList.add("yellow-piece");
            }
            if (checkWin(r, col)) {
                statusElement.innerText = `${currentPlayer} Player Wins! 🎉`;
                gameOver = true;
                return;
            }
            currentPlayer = (currentPlayer === "Red") ? "Yellow" : "Red";
            statusElement.innerText = `${currentPlayer} Player's Turn`;
            statusElement.style.color = (currentPlayer === "Red") ? "#ff3b3b" : "#d4b500";
            return;
        }
    }
}

function checkWin(r, c) {
    const directions = [
        [0, 1], 
        [1, 0],  
        [1, 1],  
        [-1, 1] 
    ];
    for (let [dr, dc] of directions) {
        let count = 1; 
        count += countDirection(r, c, dr, dc);
        count += countDirection(r, c, -dr, -dc);
        if (count >= 4) return true;
    }
    return false;
}
function countDirection(r, c, dr, dc) {
    let count = 0;
    let row = r + dr;
    let col = c + dc;
    while (
        row >= 0 && row < rows &&
        col >= 0 && col < cols &&
        board[row][col] === currentPlayer
    ) {
        count++;
        row += dr;
        col += dc;
    }
    return count;
}
resetButton.addEventListener("click", startGame);
startGame();