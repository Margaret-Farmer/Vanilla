const buttonContainer = document.querySelector('.calculator');
const displayResult = document.querySelector('#display-result');
const displayHistory = document.querySelector('#display-history');


let currentInput = '';
let previousInput = '';
let operator = null;

let history = [];

// Matched keys to button IDs so it works even if your HTML uses × or ÷ symbols
const operations = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
  divide: (a, b) => (b === 0 ? 'Error' : a / b),
};

const operatorSymbols = {
  add: '+',
  subtract: '-',
  multiply: '×',
  divide: '÷',
};

function calculateValue() {
  const previous = parseFloat(previousInput);
  const current = parseFloat(currentInput);

  // Fixed isNaN checks and operator check
  if (isNaN(previous) || isNaN(current) || !operator) {
    return;
  }

  // Fixed 'prev' to 'previous'
  const result = operations[operator](previous, current);

  // Add the equation to history and display it
  const expression = `${previous} ${operatorSymbols[operator]} ${current} = ${result}`;
  history.push(expression);
  displayHistory.textContent = history.join(' | '); // Change separator to '\n' or ', ' if preferred

  currentInput = result.toString();
  operator = null;
  previousInput = '';
  displayResult.textContent = currentInput;
}

function inputValue() {
  buttonContainer.addEventListener('click', (event) => {
    event.preventDefault();
    const target = event.target;

    if (!target.matches('button')) return;

    const value = target.textContent.trim();

    if (target.id === 'clear') {
      currentInput = '';
      previousInput = '';
      operator = null;
      history = [];
      displayResult.textContent = '0';
      displayHistory.textContent = '';
      return;
    }

    if (target.id === 'equals') {
      calculateValue();
      return;
    }

    if (['add', 'subtract', 'multiply', 'divide'].includes(target.id)) {
      if (currentInput === '') return;
      if (previousInput !== '') calculateValue();

      operator = target.id;
      previousInput = currentInput;
      currentInput = '';
      return;
    }

    if (value === '.' && currentInput.includes('.')) return;
    currentInput += value;
    displayResult.textContent = currentInput;
  });
}

inputValue();
