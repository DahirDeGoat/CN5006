console.log("This is my first program");
console.log("Well come John your month salary is 500000");

const prompt = require("prompt-sync")(); // This line is essential
console.log("starting");
const name = prompt("Enter your name: ");
console.log("Hello, ${name}");
// program that checks if the number is positive, negative or zero
// input from the user
const number = parseInt(prompt("Enter a number: "));

// check if number is greater than 0
if (number > 0) {
  console.log("The number is positive");
}

// check if number is 0
else if (number == 0) {
  console.log("The number is zero");
}

// if number is less than 0
else {
  console.log("The number is negative");
}

const num1 = 4;
const num2 = 1;

console.log(`The sum of ${num1} and ${num2} is: ${num1 + num2}`);
console.log(`The difference of ${num1} and ${num2} is: ${num1 - num2}`);
console.log(`The product of ${num1} and ${num2} is: ${num1 * num2}`);
console.log(`The quotient of ${num1} and ${num2} is: ${num1 / num2}`);
