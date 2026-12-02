const playerScoreElement = document.getElementById("player-score");
const computerScoreElement = document.getElementById("computer-score");

const playerChoiceElement = document.getElementById("player-choice");
const computerChoiceElement = document.getElementById("computer-choice");

const resultElement = document.getElementById("result");
const resetButton = document.getElementById("reset-btn");

const choiceButtons = document.querySelectorAll(".choice-btn");

let playerScore = 0;
let computerScore = 0;

const choices = ["rock", "paper", "scissors"];

const emojis = {
    rock: "✊",
    paper: "✋",
    scissors: "✌️"
};

function playGame(playerChoice) {

    const computerChoice =
        choices[Math.floor(Math.random() * choices.length)];

    playerChoiceElement.textContent = emojis[playerChoice];
    computerChoiceElement.textContent = emojis[computerChoice];

    playerChoiceElement.classList.remove("winner");
    computerChoiceElement.classList.remove("winner");

    if (playerChoice === computerChoice) {

        resultElement.textContent = "It's a Draw! 🤝";
        resultElement.className = "result-box draw";

    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {

        playerScore++;

        playerScoreElement.textContent = playerScore;

        resultElement.textContent = "You Win! 🎉";
        resultElement.className = "result-box win";

        playerChoiceElement.classList.add("winner");

    } else {

        computerScore++;

        computerScoreElement.textContent = computerScore;

        resultElement.textContent = "Computer Wins! 🤖";
        resultElement.className = "result-box lose";

        computerChoiceElement.classList.add("winner");
    }
}

// Choice Buttons
choiceButtons.forEach(button => {

    button.addEventListener("click", function() {

        const playerChoice = this.dataset.choice;

        playGame(playerChoice);

    });

});

// Reset Game
function resetGame() {

    playerScore = 0;
    computerScore = 0;

    playerScoreElement.textContent = "0";
    computerScoreElement.textContent = "0";

    playerChoiceElement.textContent = "❔";
    computerChoiceElement.textContent = "❔";

    playerChoiceElement.classList.remove("winner");
    computerChoiceElement.classList.remove("winner");

    resultElement.textContent = "Choose your move to start!";
    resultElement.className = "result-box";

}

resetButton.addEventListener("click", resetGame);