// scripts/pigLatin.js — yours to write.
//
// The markers below name requirements from README.md, so the brief, your
// Issues, the agent and this file all use the same words. Nothing reads them.

// FR006 — English to Pig Latin translator.
// Read a phrase from process.argv and translate it word by word:
//   - starts with a consonant then a vowel: move the first letter to the end, add "ay"
//   - starts with two consonants: move both to the end, add "ay"
//   - starts with a vowel: add "way" to the end
// Print the translated phrase.
//
// node scripts/pigLatin.js "Pig Latin is hard to speak"
// # Igpay Atinlay isway ardhay otay eakspay

// FR009 — Reject a missing phrase.
// If no phrase is given, print a usage message instead of letting the program
// crash.

// FR012 — Pass non-letter characters through unchanged.
// Punctuation and numbers in the input should appear in the output exactly as
// given, not translated or dropped.

// Get two numbers from the command line
const args = process.argv.slice(2);
console.log(
  "___________________________________________________________________________",
);
// Check if no no phrase
if (!args[0]) {
  console.log("your phrase is missing");
  return;
}

/* // Create array from word
const words = args[0].trim().toLowerCase();
//two consonants
const words2Consonants = args[0].trim().toLowerCase().split(" ");
const wordsVowel = args[0].trim().toLowerCase().split(" "); */

const vowels = "aeiou";

function translate(word) {
  const lower = word.toLowerCase();
  let result;

  if (vowels.indexOf(lower[0]) !== -1) {
    result = lower + "way";
  } else if (vowels.indexOf(lower[1]) !== -1) {
    result = lower.slice(1) + lower[0] + "ay";
  } else {
    result = lower.slice(2) + lower.slice(0, 2) + "ay";
  }

  // if the original started with a capital, capitalise the result
  if (word[0] !== lower[0]) {
    result = result[0].toUpperCase() + result.slice(1);
  }
  return result;
}


function translatePhrase(phrase) {
  let output = "";
  let word = "";

  for (const char of phrase) {
    // only letters change between lower and upper case
    if (char.toLowerCase() !== char.toUpperCase()) {
      word += char;                       // still inside a word
    } else {
      if (word) output += translate(word); // word just ended
      output += char;                      // keep punctuation, space or number
      word = "";
    }
  }
  if (word) output += translate(word);     // the last word
  return output;
}

const phrase = args.join(" ").trim();
console.log(translatePhrase(phrase));



console.log(
  "___________________________________________________________________________",
);
