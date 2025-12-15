const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

// Variables to store current calculation state
let currentInput = "";
let previousInput = "";
let operator = null;

// Loop through all buttons to add event listeners
for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function() {
        const value = this.getAttribute('data-value');

        if (value === 'C') {
            // Clear everything
            currentInput = "";
            previousInput = "";
            operator = null;
            updateDisplay("0");
        } 
        else if (value === 'DEL') {
            // Delete last character
            currentInput = currentInput.slice(0, -1);
            updateDisplay(currentInput || "0");
        } 
        else if (value === '=') {
            // Perform calculation
            if (operator && previousInput !== "" && currentInput !== "") {
                const result = calculate(parseFloat(previousInput), parseFloat(currentInput), operator);
                updateDisplay(result);
                previousInput = result;
                currentInput = "";
                operator = null;
            }
        } 
        else if (['+', '-', '*', '/'].includes(value)) {
            // Handle Operators
            if (currentInput !== "") {
                if (previousInput !== "") {
                    // Chain calculations if operator is clicked multiple times
                    previousInput = calculate(parseFloat(previousInput), parseFloat(currentInput), operator);
                    updateDisplay(previousInput);
                } else {
                    previousInput = currentInput;
                }
                currentInput = "";
                operator = value;
            }
        } 
        else {
            // Handle Numbers and Decimal
            if (value === '.' && currentInput.includes('.')) return; // Prevent multiple decimals
            currentInput += value;
            updateDisplay(currentInput);
        }
    });
}

function updateDisplay(val) {
    display.textContent = val;
}

function calculate(a, b, op) {
    if (op === '+') return a + b;
    if (op === '-') return a - b;
    if (op === '*') return a * b;
    if (op === '/') {
        if (b === 0) return "Error";
        return a / b;
    }
    return b;
}