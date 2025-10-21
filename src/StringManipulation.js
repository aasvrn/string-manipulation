//count the number of Characters in the given String and return the value
const countCharacters = (str) => {
  // Handle edge cases: non-string inputs
  if (typeof str !== 'string') {
    return 0;
  }
  return str.length;
}

//count the number of vowels in the given String and return the value
const countVowels = (str) => {
  // Handle edge cases: non-string inputs
  if (typeof str !== 'string') {
    return 0;
  }
  
  // Convert to lowercase for case-insensitive matching
  const vowels = 'aeiou';
  let count = 0;
  
  for (let char of str.toLowerCase()) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  
  return count;
}

//Check the existence of the given String in the Specified String and return the value
const checkExistenceOfStr = (str, checkStr) => {
  // Handle edge cases: non-string inputs
  if (typeof str !== 'string' || typeof checkStr !== 'string') {
    return false;
  }
  
  return str.includes(checkStr);
}

//replace a word and return the value
const replaceWord = (str, wordToBeReplaced, replaceWord) => {
  // Handle edge cases: non-string inputs
  if (typeof str !== 'string' || typeof wordToBeReplaced !== 'string' || typeof replaceWord !== 'string') {
    return str;
  }
  
  // Use global flag to replace all occurrences
  const regex = new RegExp(wordToBeReplaced, 'g');
  return str.replace(regex, replaceWord);
}

//convert the specified string into Title Case and return the value
const titleCaseConversion = (str) => {
  // Handle edge cases: non-string inputs or empty string
  if (typeof str !== 'string') {
    return '';
  }
  
  if (str === '') {
    return '';
  }
  
  return str.split(' ').map(word => {
    if (word.length === 0) return word;
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  }).join(' ');
}

// find the largest word (in terms of length) in the specified string and return the value
const findLongestWord = (str) => {
  // Handle edge cases: non-string inputs or empty string
  if (typeof str !== 'string' || str === '') {
    return '';
  }
  
  // Split by spaces and remove punctuation, then find longest word
  const words = str.split(' ').map(word => word.replace(/[^\w]/g, '')).filter(word => word.length > 0);
  
  if (words.length === 0) {
    return '';
  }
  
  let longestWord = words[0];
  
  for (let word of words) {
    if (word.length > longestWord.length) {
      longestWord = word;
    }
  }
  
  return longestWord;
}


module.exports = {
  countCharacters,
  countVowels,
  checkExistenceOfStr,
  replaceWord,
  titleCaseConversion,
  findLongestWord
}