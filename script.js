const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentInput = '';
let lastResult = null;
let resetNext = false;

function updateDisplay(value) {
  display.value = value;
}

function calculateExpression(expr) {
  try {
    // Use eval carefully only because we control the input (numbers and operators)
    return Function('"use strict";return (' + expr + ')')();
  } catch {
    return 'Error';
  }
}

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const num = button.getAttribute('data-num');
    const op = button.getAttribute('data-op');

    if (button.id === 'clear') {
      currentInput = '';
      updateDisplay('');
      return;
    }

    if (button.id === 'equals') {
      if (currentInput === '') return;
      const result = calculateExpression(currentInput);
      updateDisplay(result);
      currentInput = result.toString();
      resetNext = true;
      return;
    }

    if (button.id === 'decimal') {
      // Prevent multiple decimals in a number segment
      const parts = currentInput.split(/[\+\-\*\/]/);
      const lastPart = parts[parts.length - 1];
      if (!lastPart.includes('.')) {
        currentInput += '.';
        updateDisplay(currentInput);
      }
      return;
    }

    if (num !== null) {
      if (resetNext) {
        currentInput = '';
        resetNext = false;
      }
      currentInput += num;
      updateDisplay(currentInput);
      return;
    }

    if (op !== null) {
      // Avoid consecutive operators
      if (currentInput === '') return;
      if (/[+\-*/]$/.test(currentInput)) {
        currentInput = currentInput.slice(0, -1) + op;
      } else {
        currentInput += op;
      }
      updateDisplay(currentInput);
    }
  });
});

// Bonus: Keyboard support
window.addEventListener('keydown', (e) => {
  const allowedKeys = '0123456789+-*/.=cCEnterBackspace';
  if (!allowedKeys.includes(e.key)) return;

  e.preventDefault();

  if (e.key >= '0' && e.key <= '9') {
    if (resetNext) {
      currentInput = '';
      resetNext = false;
    }
    currentInput += e.key;
    updateDisplay(currentInput);
  } else if ('+-*/'.includes(e.key)) {
    if (currentInput === '') return;
    if (/[+\-*/]$/.test(currentInput)) {
      currentInput = currentInput.slice(0, -1) + e.key;
    } else {
      currentInput += e.key;
    }
    updateDisplay(currentInput);
  } else if (e.key === '.' || e.key === ',') {
    // Handle decimal point
    const parts = currentInput.split(/[\+\-\*\/]/);
    const lastPart = parts[parts.length - 1];
    if (!lastPart.includes('.')) {
      currentInput += '.';
      updateDisplay(currentInput);
    }
  } else if (e.key === 'Enter' || e.key === '=') {
    if (currentInput === '') return;
    const result = calculateExpression(currentInput);
    updateDisplay(result);
    currentInput = result.toString();
    resetNext = true;
  } else if (e.key.toLowerCase() === 'c') {
    currentInput = '';
    updateDisplay('');
  } else if (e.key === 'Backspace') {
    if (resetNext) {
      currentInput = '';
      resetNext = false;
    } else {
      currentInput = currentInput.slice(0, -1);
    }
    updateDisplay(currentInput);
  }
});
