/*
# js-problems-part1-practice-tasks

### Task-1: 
Write a function to convert temperature from Celsius to Fahrenheit.
*/

function temp(temperature) {
  let f = (temperature * 9) / 5 + 32;
  return f;
}
console.log(temp(21.5));

/*
### Task-2: 
You are given an array of numbers. Count how many times the a number is repeated in the array. 

sample-input: 
numbers = [5,6,11,12,98, 5]

find: 5

output: 2

<br/>

sample-input: 

numbers = [5,6,11,12,98, 5]

find: 25

output: 0
*/

const numbers = [5, 6, 11, 12, 98, 5];
const find = 5;
let count = 0;
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] === find) {
    count++;
  }
}
console.log(count);

/*
### Task-3: 
Write a function to count the number of vowels in a string.
*/

function vowelCount(vowelStr) {
  vowelStr = vowelStr.toLowerCase();
  let count = 0;
  for (let i = 0; i < vowelStr.length; i++) {
    if (
      vowelStr[i] === "a" ||
      vowelStr[i] === "e" ||
      vowelStr[i] === "i" ||
      vowelStr[i] === "o" ||
      vowelStr[i] === "u"
    ) {
      count++;
    }
  }
  return count;
}
console.log(vowelCount("STRING"));

/*
### Task-4: 
Write a function to find the longest word in a given string.

sample-input: 
I am learning Programming to become a programmer

sample-output: Programming

*/

function findlargest(largestStr) {
  let lgStr = largestStr.split(" ");

  let largest = "";
  for (let i = 0; i < lgStr.length; i++) {
    if (lgStr[i].length > largest.length) {
      largest = lgStr[i];
    }
  }
  return largest;
}

console.log(findlargest("I am learning Programming to become a programmer"));

/*
### Task-5: 
Generate a random number between 10 to 20.
*/


let randomNumber=Math.floor( Math.random()*10+10);
console.log(randomNumber);