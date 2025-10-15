const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
let currentInput = '';
let lastInput = '';
let operator = '';
let resultDisplayed = false;

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const value = btn.getAttribute('data-value');
        if (btn.id === 'clear') {
            currentInput = '';
            lastInput = '';
            operator = '';
            display.textContent = '0';
            resultDisplayed = false;
        } else if (btn.id === 'equals') {
            if (operator && lastInput !== '' && currentInput !== '') {
                let res = 0;
                const a = parseFloat(lastInput);
                const b = parseFloat(currentInput);
                switch (operator) {
                    case '+': res = a + b; break;
                    case '-': res = a - b; break;
                    case '*': res = a * b; break;
                    case '/': res = b !== 0 ? a / b : 'Error'; break;
                }
                display.textContent = res;
                currentInput = '';
                lastInput = '';
                operator = '';
                resultDisplayed = true;
            }
        } else if (btn.classList.contains('operator')) {
            if (currentInput !== '') {
                if (lastInput !== '' && operator) {
                    // Chain operations
                    let res = 0;
                    const a = parseFloat(lastInput);
                    const b = parseFloat(currentInput);
                    switch (operator) {
                        case '+': res = a + b; break;
                        case '-': res = a - b; break;
                        case '*': res = a * b; break;
                        case '/': res = b !== 0 ? a / b : 'Error'; break;
                    }
                    lastInput = res.toString();
                } else {
                    lastInput = currentInput;
                }
                currentInput = '';
            }
            operator = value;
            display.textContent = lastInput + ' ' + operator;
            resultDisplayed = false;
        } else {
            if (resultDisplayed) {
                currentInput = '';
                resultDisplayed = false;
            }
            if (value === '.' && currentInput.includes('.')) return;
            currentInput += value;
            display.textContent = (operator ? lastInput + ' ' + operator + ' ' : '') + currentInput;
        }
    });
});