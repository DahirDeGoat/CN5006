const prompt = require("prompt-sync")();

// Accept student information
const fullName = prompt("Enter your full name: ");
const studentID = prompt("Enter your student id: ") ?? "U3065088";
const labGroup = prompt("Enter your lab group number: ");
const language = prompt("Enter your favourite programming language: ");

// Display current date and time
const now = new Date();

const currentDateTime = now.toLocaleString("en-GB", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

// Arrow function for favourite programming language
const favouriteLanguage = () => language;

// Calculate verification number using last 4 digits
const verificationNumber = studentID
  .slice(-4)
  .split("")
  .reduce((total, digit) => total + Number(digit), 0);

// Display student information
console.log("\n========================================");
console.log("Student Name:", fullName);
console.log("Student ID:", studentID);
console.log("Lab Group:", labGroup);
console.log("Current Date and Time:", currentDateTime);
console.log("Favourite Programming Language:", favouriteLanguage());
console.log("Verification Number:", verificationNumber);
console.log("\n========================================");
