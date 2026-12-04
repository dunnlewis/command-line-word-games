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

const playerSelect = args[0];
const computerSelect = selectMove();
console.log("===========================================================================");
console.log(`Computer: ${computerSelect} || Player: ${playerSelect}`);
console.log("===========================================================================");
console.log("___________________________________________________________________________");
if (playerSelect === computerSelect ){console.log("DRAW");}
else if(playerSelect === "rock" && computerSelect=== "paper"){ console.log("Computer WON!");}
else if(playerSelect === "paper" && computerSelect=== "rock"){ console.log("Player WON!");}
else if(playerSelect === "scissors" && computerSelect=== "rock"){ console.log("Computer WON!");}
else if(playerSelect === "scissors" && computerSelect=== "paper"){ console.log("Player WON!");}
else if(playerSelect === "paper" && computerSelect=== "scissors"){ console.log("Computer WON!");}
else if(playerSelect === "rock" && computerSelect === "scissors"){ console.log("Player WON!");}
console.log("===========================================================================");

