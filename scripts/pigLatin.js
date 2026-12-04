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
  if (vowels.indexOf(word[0]) !== -1) {
    // starts with a vowel
    return word + "way";
  } else if (vowels.indexOf(word[1]) !== -1) {
    // consonant, then vowel
    return word.slice(1) + word[0] + "ay";
  } else {
    // two consonants
    return word.slice(2) + word.slice(0, 2) + "ay";
  }
}

const phrase = args[0].trim().toLowerCase();
console.log(phrase.split(" ").map(translate).join(" "));


console.log(
  "___________________________________________________________________________",
);
