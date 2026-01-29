let currentInput = '0';
let previousInput = '';
let operation = undefined;

const currentDisplay = document.getElementById('current-val');
const previousDisplay = document.getElementById('previous-val');

function updateDisplay() {
    currentDisplay.innerText = currentInput;
    if (operation != null) {
        previousDisplay.innerText = `${previousInput} ${operation}`;
    } else {
        previousDisplay.innerText = '';
    }
}

function appendNumber(number) {
    if (number === '.' && currentInput.includes('.')) return;
    if (currentInput === '0' && number !== '.') {
        currentInput = number.toString();
    } else {
        currentInput = currentInput.toString() + number.toString();
    }
    updateDisplay();
}

function chooseOperator(op) {
    if (currentInput === '') return;
    if (previousInput !== '') {
        compute();
    }
    operation = op;
    previousInput = currentInput;
    currentInput = '';
    updateDisplay();
}

function compute() {
    let computation;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    if (isNaN(prev) || isNaN(current)) return;

    switch (operation) {
        case '+': computation = prev + current; break;
        case '-': computation = prev - current; break;
        case '×': computation = prev * current; break;
        case '÷': computation = prev / current; break;
        case '^': computation = Math.pow(prev, current); break;
        default: return;
    }

    currentInput = computation;
    operation = undefined;
    previousInput = '';
    updateDisplay();
}

function setPercentage() {
    if (currentInput === '0') return;
    currentInput = (parseFloat(currentInput) / 100).toString();
    updateDisplay();
}

function deleteLast() {
    if (currentInput === '0') return;
    currentInput = currentInput.toString().slice(0, -1);
    if (currentInput === '') currentInput = '0';
    updateDisplay();
}

function clearDisplay() {
    currentInput = '0';
    previousInput = '';
    operation = undefined;
    updateDisplay();
}
