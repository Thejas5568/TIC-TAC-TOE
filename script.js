// Get the HTML elements that JavaScript needs to work with.
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart-button");

// An empty string means that a cell has not been selected yet.
let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

// Every possible way to win: rows, columns, and diagonals.
const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// This function runs when a player clicks a cell.
function handleCellClick(event) {
    const clickedCell = event.target;
    const cellIndex = Number(clickedCell.dataset.index);

    // Do nothing if the game has ended or this cell is already occupied.
    if (!gameActive || board[cellIndex] !== "") {
        return;
    }

    // Save the move and show it on the page.
    board[cellIndex] = currentPlayer;
    clickedCell.textContent = currentPlayer;
    clickedCell.classList.add(currentPlayer.toLowerCase());
    clickedCell.disabled = true;

    // Check whether this move wins the game.
    if (checkWinner()) {
        statusText.textContent = `Player ${currentPlayer} wins!`;
        gameActive = false;
        return;
    }

    // If there are no empty cells left, the game is a draw.
    if (board.every(cell => cell !== "")) {
        statusText.textContent = "It's a draw!";
        gameActive = false;
        return;
    }

    // Change to the other player.
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s turn`;
}

// Check all winning combinations against the board.
function checkWinner() {
    for (let combination of winningCombinations) {
        const [a, b, c] = combination;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {
            // Highlight the three cells that made the winning line.
            cells[a].classList.add("winner");
            cells[b].classList.add("winner");
            cells[c].classList.add("winner");
            return true;
        }
    }

    return false;
}

// Reset all game values and clear the board.
function restartGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;
    statusText.textContent = "Player X's turn";

    cells.forEach(cell => {
        cell.textContent = "";
        cell.disabled = false;
        cell.classList.remove("x", "o", "winner");
    });
}

// Add a click event listener to every cell.
cells.forEach(cell => {
    cell.addEventListener("click", handleCellClick);
});

// The restart button starts a fresh game.
restartButton.addEventListener("click", restartGame);
