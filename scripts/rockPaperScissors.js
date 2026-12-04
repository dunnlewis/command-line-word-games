// scripts/rockPaperScissors.js — yours to write.
//
// The markers below name requirements from README.md, so the brief, your
// Issues, the agent and this file all use the same words. Nothing reads them.

// FR005 — Rock Paper Scissors.
// Read the player's move from process.argv, generate a random move for the
// computer, decide the winner (or a draw) by the rules of the game, and print
// the result to the console.
//
// node scripts/rockPaperScissors.js rock
// # You chose rock. Computer chose scissors. You win!

// FR008 — Reject an invalid or missing move.
// If no move is given, or it isn't one of rock, paper or scissors, print a
// usage message instead of letting the program crash or silently guess.

// Get two numbers from the command line
const args = process.argv.slice(2);

const rockPaperArray = ["rock", "paper","scissors"];

function selectMove() {
  return rockPaperArray[Math.floor(Math.random() * rockPaperArray.length)];
}

// FR008 — Reject an invalid or missing move
if (!args[0]) {
  console.log("Usage: node scripts/rockPaperScissors.js rock|paper|scissors");
   return;
}


const playerSelect = args[0].trim().toLowerCase();
const computerSelect = selectMove();
console.log("===========================================================================");
console.log(`Computer: ${computerSelect} || Player: ${playerSelect}`);
console.log("===========================================================================");
console.log("___________________________________________________________________________");


if (playerSelect !== "rock" && playerSelect !== "paper" && playerSelect !== "scissors") {
  console.log("Invalid choice. Type rock, paper or scissors.");
} else {
 
console.log("___________________________________________________________________________");


if (playerSelect === computerSelect) {
  console.log("DRAW");
} else if (
  (playerSelect === "rock" && computerSelect === "scissors") ||
  (playerSelect === "paper" && computerSelect === "rock") ||
  (playerSelect === "scissors" && computerSelect === "paper")
) {
  console.log("Player WON!");
} else {
  console.log("Computer WON!");
}
}
console.log("===========================================================================");

