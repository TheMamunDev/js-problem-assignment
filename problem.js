// Problem 1: Reverse a String

const string = 'hello world';
// let reversedString = [];
const res = string.split('').reverse().join('');
console.log(res);
// for (let i = 0; i <= string.length - 1; i++) {
//   reversedString.unshift(string[i]);
// }
// console.log(reversedString.join(''));

// Problem 2: Count Vowels in a String
const vowels = ['A', 'E', 'I', 'O', 'U'];
const sentence = 'hello world';
let count = 0;
for (let i = 0; i <= sentence.length - 1; i++) {
  if (vowels.includes(sentence[i].toUpperCase())) {
    count++;
  }
}

console.log(count);

// Problem 3: Check for Palindrome

const isPalindrome = string => {
  const reversed = string.split('').reverse().join('');
  return reversed === string;
};
console.log(isPalindrome('madam'));

// Problem 4: Find the Maximum Number

function findMax(arr) {
  if (!arr || arr.length === 0) return null;
  // let max = arr[0];
  // for (let i = 0; i < arr.length; i++) {
  //   if (arr[i] > max) {
  //     max = arr[i];
  //   }
  // }
  // return max;
  return Math.max(...arr);
}

console.log(findMax([5, 10, 77, 6, 5, 22]));

// Problem 5: Remove Duplicates from an Array

function removeDuplicates(arr) {
  let result = [];

  // for (let i = 0; i < arr.length; i++) {
  //   if (!result.includes(arr[i])) {
  //     result.push(arr[i]);
  //   }
  // }

  // return result;
  return [...new Set(arr)];
}

console.log(removeDuplicates([1, 2, 3, 4, 4, 4, 5, 5, 4, 3, 7]));

// Problem 6: Sum of All Numbers in an Array

function sum(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += Number(arr[i]);
  }
  return sum;
}

console.log(sum([1, 2, 5, 33, 22, 11]));

// Problem 7: Find Even Numbers in an Array

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let evenNumbers = [];
numbers.forEach(no => {
  if (no % 2 === 0) {
    evenNumbers.push(no);
  }
});
console.log(evenNumbers);

// Problem 8: Capitalize First Letter of Each Word

const sent = 'hello world';
const capitalizedWords = sent
  .split(' ')
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(' ');
console.log(capitalizedWords);

// Problem 9: Find the Factorial of a Number

function factorial(num) {
  let result = 0;
  if (num === 0) {
    return 1;
  } else {
    result = num * factorial(num - 1);
  }
  return result;
}

console.log(factorial(3));

// Problem 10: PingPong Challenge

const pingNumbers = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
];
function pingPong(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 3 === 0 && arr[i] % 5 === 0) {
      result.push('pingpong');
    } else if (arr[i] % 5 === 0) {
      result.push('pong');
    } else if (arr[i] % 3 === 0) {
      result.push('ping');
    } else {
      result.push(arr[i]);
    }
  }
  return result;
}

console.log(pingPong(pingNumbers));
