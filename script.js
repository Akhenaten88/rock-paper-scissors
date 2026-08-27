const choices = ["rock", "paper", "scissors"];

const score = {
  player: 0,
  computer: 0
};

function playGame(playerChoice) {
  const randomIndex = Math.floor(Math.random() * choices.length);
  const computerChoice = choices[randomIndex];

  document.getElementById("player-choice").textContent = playerChoice;
  document.getElementById("computer-choice").textContent = computerChoice;

  let result;

  if (playerChoice === computerChoice) {
    result = "It's a draw!";
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper")
  ) {
    result = "You win! 🎉";
    score.player++;
  } else {
    result = "Computer wins! 🤖";
    score.computer++;
  }

  document.getElementById("result").textContent = result;
  document.getElementById("player-score").textContent = score.player;
  document.getElementById("computer-score").textContent = score.computer;
}