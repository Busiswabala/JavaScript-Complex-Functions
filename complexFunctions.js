// TODO: Create a function called ‘multiply’ that will take in 3 parameter andmultiplyall 3 numbers together. Note: The argument passed must NOT be the same number.
function multiply(num1, num2, num3) {
  return num1 * num2 * num3;
}
let value1 = prompt("Enter the first value:");
let value2 = prompt("Enter the second value:");
let value3 = prompt("Enter the third value:");
console.log(multiply(value1, value2, value3));
// TODO: Create a function expression called ‘convertToSeconds’ that takes inanumber of minutes as an argument and returns the amount in seconds. ***Donotuse a console.log() inside of the function***
function convertToSeconds(minutes) {
  return minutes * 60;
}
let seconds = prompt("Enter the value of seconds:");
console.log(convertToSeconds(seconds));
// TODO: Create a function called fahrenheitToCelsius that takes the temperatureasan parameter and returns the equivalent temperature in Celsius. ***
function fahrenheitToCelsius(temperature) {
  return (temperature - 32) * (5 / 9);
}
let fahrenheit = prompt("Enter your desired temperature:");
console.log(fahrenheitToCelsius(fahrenheit) + " " + "Celsius");
// TODO: Create a function that takes a string as a parameter and returns thereverseof the string. ***Do not use a console.log() inside of the function***Do not use console log
function reverseString(strParameter) {
  return str.split("").reverse().join("");
}
let parameterStr = prompt("Enter any desired word to reverse:");
console.log(reverseString(parameterStr));

// TODO: Create a function that takes in a string and returns the number of Vowelsinthe sentence. E.g. countVowels(‘Javascript’)
function countVowels(giveMeString) {
  const vowels = giveMeString.match(/[aeiou]/gi);
  return vowels ? vowels.length : 0;
}
let giveMeText = prompt("Enter any text to be counted:");
console.log(countVowels(giveMeText));
// TODO: Create a “isPrime” function that takes a number as a parameter andreturnstrue if the number is prime, and false otherwise. Make sure to test your codewith4number
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}
let value = prompt("Enter any value to be checked:");
console.log(isPrime(value));
