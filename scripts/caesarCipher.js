// scripts/caesarCipher.js — yours to write.
//
// The markers below name requirements from README.md, so the brief, your
// Issues, the agent and this file all use the same words. Nothing reads them.

// FR007 — Caesar Cipher.
// Read a phrase and a shift number from process.argv. Shift every letter by
// that amount, case-insensitively; a positive shift moves right through the
// alphabet, a negative one moves left. Print the encrypted phrase.
//
// node scripts/caesarCipher.js "hello world" 3
// # khoor zruog

// FR010 — Reject a missing or non-numeric shift.
// If the shift isn't given, or isn't a number, print a usage message instead
// of letting the program crash or silently treat it as zero.

// FR011 — Pass non-letter characters through unchanged.
// Spaces, punctuation and numbers in the input should appear in the output
// exactly as given, never shifted.
const englishAlphabet=["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"]
// Get two numbers from the command line
const args = process.argv.slice(2);
console.log(
  "___________________________________________________________________________"
);


const phrase = args[0];
const shiftVal = args[1];


// FR010 — Reject a missing or non-numeric shift.
if (!phrase || !shiftVal) {
  console.log("your phrase or shift is missing");
  return;
} else if (Number.isNaN(Number(shiftVal))) {
  console.log("Shift is not a Number");
  return;
}

const shift = Number(shiftVal);   

console.log(englishAlphabet.indexOf(phrase[0]));
const masterArray=[]

function shiftLetter(char, shift) {
  const position = englishAlphabet.indexOf(char.toLowerCase());

  if (position === -1) {
    return char;       
  }

const newPosition = ((position + shift) % 26 + 26) % 26;
//return englishAlphabet[newPosition];
//const newPosition = position+shift;
 /* console.log(newPosition); 
 console.log("old:",position,"<----",char,"new:",newPosition,"--->",englishAlphabet[newPosition]);
masterArray.push(englishAlphabet[newPosition]);

console.log("----->",masterArray.join(""));

 */

/* const shifted = phrase.map((_, i, englishAlphabet) => {
  const newIndex = (i - shift + englishAlphabet.length) % englishAlphabet.length;
  return englishAlphabet[newIndex];
}); */

return englishAlphabet[newPosition];
//return masterArray.join("");

}
console.log(shiftLetter(phrase[0], shift));
console.log(
  "___________________________________________________________________________")

let output = "";
// FR011 — Pass non-letter characters through unchanged.
for (const char of phrase) {
  output += shiftLetter(char, shift);
}
console.log(output);

console.log("output:",output);

console.log(
  "___________________________________________________________________________")
//console.log(phrase.split(""));