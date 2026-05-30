const rockBtn = document.getElementById("rock");
const paperBtn = document.getElementById("paper");
const scissorsBtn = document.getElementById("scissors");
const resultText = document.getElementById("result");
const restartbtn = document.getElementById("restart");
const playerScoreText = document.getElementById("your_score");
const computerScoreText = document.getElementById("computer_score");

const choices = ["rock", "paper", "scissors"];
let playerScore = 0;
let computerScore = 0;

function play(playerChoice) {
  const computerChoice = compChoice();
  let result = "";
  if (playerChoice === compChoice) {
    console.log("Draw!");
    resultText.style.color = "orange";
  } else if (playerChoice != compChoice) {
    if (
      (playerChoice === "rock" && computerChoice === "scissors") ||
      (playerChoice === "paper" && computerChoice === "rock") ||
      (playerChoice === "scissors" && computerChoice === "paper")
    ) {
      result = "You WIN!";
      resultText.style.color = "green";
      playerScore++;
    } else {
      result = "Computer WINS!";
      resultText.style.color = "red";
      computerScore++;
    }
  }
  playerScoreText.innerText = playerScore;
  computerScoreText.innerText = computerScore;
  resultText.innerText = `You Chose ${playerChoice}
  Computer Chose ${computerChoice}
  ${result}`;
}

function choiceListeners(button, choice) {
  button.addEventListener("click", () => {
    play(choice);
  });
}

choiceListeners(rockBtn, "rock");
choiceListeners(paperBtn, "paper");
choiceListeners(scissorsBtn, "scissors");

function compChoice() {
  const randchoice = Math.floor(Math.random() * 3);
  return choices[randchoice];
  console.log(choices);
}

function restartGame() {
  playerScore = 0;
  computerScore = 0;
  playerScoreText.innerText = playerScore;
  computerScoreText.innerText = computerScore;
  resultText.innerText = "Choose an option!";
}

restartbtn.addEventListener("click", restartGame);
