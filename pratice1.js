// Write a program for palindrom string

function isPalindrome(str) {
  const cleanStr = str.replace(/\s+/g, '').toLowerCase();

  console.log(cleanStr);
  

  const reversed = cleanStr.split('').reverse().join('');

  console.log(reversed);
  
  return cleanStr === reversed;
}

console.log(isPalindrome("A man a plan a canal Panama"));
console.log(isPalindrome("12321"));
console.log(isPalindrome("12345"));