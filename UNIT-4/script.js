const result = document.getElementById("result");

// Calculation functions
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return "Cannot divide by zero";
    }
    return a / b;
}

// Read both inputs and show the answer
function calculate(operation) {
    const first = document.getElementById("num1").value;
    const second = document.getElementById("num2").value;

    if (first === "" || second === "") {
        result.textContent = "Please enter both numbers";
        return;
    }

    result.textContent = "Result: " + operation(Number(first), Number(second));
}

// Button clicks
document.getElementById("add").addEventListener("click", function () {
    calculate(add);
});
document.getElementById("sub").addEventListener("click", function () {
    calculate(subtract);
});
document.getElementById("mul").addEventListener("click", function () {
    calculate(multiply);
});
document.getElementById("div").addEventListener("click", function () {
    calculate(divide);
});