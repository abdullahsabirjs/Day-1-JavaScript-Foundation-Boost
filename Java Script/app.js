
let number = Number(prompt("Enter a number"));

if (isNaN(number)) {
  console.log("Please enter a valid number");
} else if (number % 2 === 0) {
  console.log("Even number");
} else {
  console.log("Odd number");
}
