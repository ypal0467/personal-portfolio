const display = document.getElementById("display");

let currentInput = "0";
let previousInput = "";
let operator = "";
let shouldReset = false;

function updateDisplay() {
    display.textContent = currentInput;
}

function appendNumber(number) {
    if (shouldReset) {
        currentInput = number;
        shouldReset = false;
    } else {
        currentInput = currentInput === "0"
            ? number
            : currentInput + number;
    }

    updateDisplay();
}

function appendDecimal() {
    if (shouldReset) {
        currentInput = "0";
        shouldReset = false;
    }

    if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}

function chooseOperator(selectedOperator) {
    if (operator && !shouldReset) {
        calculate();
    }

    previousInput = currentInput;
    operator = selectedOperator;
    shouldReset = true;
}

function calculate() {
    if (!operator || previousInput === "") return;

    const first = parseFloat(previousInput);
    const second = parseFloat(currentInput);
    let result;

    switch (operator) {
        case "+":
            result = first + second;
            break;

        case "-":
            result = first - second;
            break;

        case "*":
        case "×":
            result = first * second;
            break;

        case "/":
        case "÷":
            if (second === 0) {
                currentInput = "Error";
                operator = "";
                previousInput = "";
                shouldReset = true;
                updateDisplay();
                return;
            }
            result = first / second;
            break;

        default:
            return;
    }

    currentInput = String(
        parseFloat(result.toPrecision(12))
    );

    operator = "";
    previousInput = "";
    shouldReset = true;

    updateDisplay();
}

function clearDisplay() {
    currentInput = "0";
    previousInput = "";
    operator = "";
    shouldReset = false;
    updateDisplay();
}

function deleteNumber() {
    if (shouldReset || currentInput === "Error") {
        clearDisplay();
        return;
    }

    currentInput = currentInput.length > 1
        ? currentInput.slice(0, -1)
        : "0";

    updateDisplay();
}

function percentage() {
    currentInput = String(parseFloat(currentInput) / 100);
    updateDisplay();
}

// Keyboard Support
document.addEventListener("keydown", function(event) {
    const key = event.key;

    if (key >= "0" && key <= "9") {
        appendNumber(key);
    } else if (key === ".") {
        appendDecimal();
    } else if (["+", "-", "*", "/"].includes(key)) {
        chooseOperator(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Backspace") {
        deleteNumber();
    } else if (key === "Escape") {
        clearDisplay();
    } else if (key === "%") {
        percentage();
    }
});

// Initial Display
updateDisplay();