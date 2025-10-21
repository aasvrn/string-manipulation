// Import all string manipulation functions from StringManipulation.js
const StringManipulation = require('./src/StringManipulation');

// Sample string for demonstration
const sampleString = "Hi, welcome to learning Programming";
const emptyString = "";

console.log("=== String Manipulation Functions Demo ===\n");

// 1. Character Count Demo
console.log("1. Character Count:");
console.log(`Input: "${sampleString}"`);
console.log(`Character count: ${StringManipulation.countCharacters(sampleString)}`);
console.log(`Empty string character count: ${StringManipulation.countCharacters(emptyString)}`);
console.log();

// 2. Vowel Count Demo
console.log("2. Vowel Count:");
console.log(`Input: "${sampleString}"`);
console.log(`Vowel count: ${StringManipulation.countVowels(sampleString)}`);
console.log(`Vowel count in "Programming": ${StringManipulation.countVowels("Programming")}`);
console.log(`Empty string vowel count: ${StringManipulation.countVowels(emptyString)}`);
console.log();

// 3. Substring Check Demo
console.log("3. Substring Existence Check:");
console.log(`Input: "${sampleString}"`);
console.log(`Contains "welcome": ${StringManipulation.checkExistenceOfStr(sampleString, "welcome")}`);
console.log(`Contains "Hello": ${StringManipulation.checkExistenceOfStr(sampleString, "Hello")}`);
console.log(`"Programming" contains "gram": ${StringManipulation.checkExistenceOfStr("Programming", "gram")}`);
console.log();

// 4. Word Replacement Demo
console.log("4. Word Replacement:");
console.log(`Input: "${sampleString}"`);
console.log(`Replace "Programming" with "Platform": "${StringManipulation.replaceWord(sampleString, "Programming", "Platform")}"`);
console.log(`Replace non-existent word "Hello" with "Hi": "${StringManipulation.replaceWord(sampleString, "Hello", "Hi")}"`);
console.log();

// 5. Title Case Conversion Demo
console.log("5. Title Case Conversion:");
console.log(`Input: "${sampleString}"`);
console.log(`Title case: "${StringManipulation.titleCaseConversion(sampleString)}"`);
console.log(`Empty string title case: "${StringManipulation.titleCaseConversion(emptyString)}"`);
console.log();

// 6. Longest Word Finder Demo
console.log("6. Longest Word Finder:");
console.log(`Input: "${sampleString}"`);
console.log(`Longest word: "${StringManipulation.findLongestWord(sampleString)}"`);
console.log(`Empty string longest word: "${StringManipulation.findLongestWord(emptyString)}"`);
console.log();

console.log("=== Demo Complete ===");