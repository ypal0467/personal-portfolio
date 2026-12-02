const cells = document.querySelectorAll(".cell");

const turnIndicator = document.getElementById("turn-indicator");
const resultMessage = document.getElementById("result-message");

const restartButton = document.getElementById("restart-btn");
const resetScoreButton = document.getElementById("reset-score-btn");

const scoreXElement = document.getElementById("score-x");
const scoreOElement = document.getElementById("score-o");
const scoreDrawElement = document.getElementById("score-draw");

let currentPlayer = "X";
let gameActive = true;

let board = ["", "", "", "", "", "", "", "", ""];

let scores = {
    X: 0,
    O: 0,
    draw: 0
};

// All possible winning combinations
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

// Handle cell click
function handleCellClick(event) {

    const cell = event.currentTarget;
    const index = Number(cell.dataset.index);

    if (board[index] !== "" || !gameActive) {
        return;
    }

    board[index] = currentPlayer;

    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());
    cell.disabled = true;

    checkWinner();
}

// Check winner
function checkWinner() {

    let winningCombo = null;

    for (const combination of winningCombinations) {

        const [a, b, c] = combination;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {
            winningCombo = combination;
            break;
        }
    }

    if (winningCombo) {
        endGame(winningCombo);
        return;
    }

    // Check draw
    if (!board.includes("")) {

        gameActive = false;
        scores.draw++;

        updateScore();

        turnIndicator.textContent = "GAME DRAW";
        resultMessage.textContent = "It's a Draw! 🤝";

        return;
    }

    // Switch player
    currentPlayer = currentPlayer === "X" ? "O" : "X";

    updateTurn();
}

// Declare winner
function endGame(winningCombo) {

    gameActive = false;

    scores[currentPlayer]++;

    winningCombo.forEach(index => {
        cells[index].classList.add("winner-cell");
    });

    turnIndicator.textContent = `PLAYER ${currentPlayer} WINS!`;

    resultMessage.textContent =
        `Congratulations! Player ${currentPlayer} wins! 🎉`;

    updateScore();
}

// Update turn
function updateTurn() {

    turnIndicator.textContent =
        `PLAYER ${currentPlayer}'S TURN`;

    resultMessage.textContent =
        `Player ${currentPlayer}, make your move!`;
}

// Update scoreboard
function updateScore() {

    scoreXElement.textContent = scores.X;
    scoreOElement.textContent = scores.O;
    scoreDrawElement.textContent = scores.draw;
}

// Restart current round
function restartGame() {

    board = ["", "", "", "", "", "", "", "", ""];

    currentPlayer = "X";
    gameActive = true;

    cells.forEach(cell => {

        cell.textContent = "";

        cell.disabled = false;

        cell.classList.remove(
            "x",
            "o",
            "winner-cell"
        );

    });

    updateTurn();
}

// Reset all scores
function resetScores() {

    scores = {
        X: 0,
        O: 0,
        draw: 0
    };

    updateScore();
    restartGame();

    resultMessage.textContent = "Scores reset! New game starts.";
}

// Add click events
cells.forEach(cell => {
    cell.addEventListener("click", handleCellClick);
});

restartButton.addEventListener("click", restartGame);

resetScoreButton.addEventListener("click", resetScores);

// Initial setup
updateTurn();
updateScore();