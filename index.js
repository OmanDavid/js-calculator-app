// History array to store all calculations
const calculationHistory = [];

// Function to add a calculation to the history
function addToHistory(num1, num2, operator, result) {
  calculationHistory.push({
    num1,
    num2,
    operator,
    result,
  });
}

// Basic arithmetic functions
function add(num1, num2) {
  const result = num1 + num2;
  addToHistory(num1, num2, "+", result);
  return result;
}

function subtract(num1, num2) {
  const result = num1 - num2;
  addToHistory(num1, num2, "-", result);
  return result;
}

function multiply(num1, num2) {
  const result = num1 * num2;
  addToHistory(num1, num2, "*", result);
  return result;
}

function divide(num1, num2) {
  if (num2 === 0) {
    console.log("Error: Cannot divide by zero.");
    return null;
  }
  const result = num1 / num2;
  addToHistory(num1, num2, "/", result);
  return result;
}

// Function to display calculation history
function displayHistory() {
  if (calculationHistory.length === 0) {
    console.log("No calculations stored yet.");
    return;
  }

  console.log("Calculation History:");
  calculationHistory.forEach((entry, index) => {
    console.log(
      `${index + 1}. ${entry.num1} ${entry.operator} ${entry.num2} = ${entry.result}`
    );
  });
}

module.exports = { add, subtract, multiply, divide, displayHistory, calculationHistory };