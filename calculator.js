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
        return null;
    }
    return a / b;
}

function calculate(a, b, operation) {
    switch (operation) {
        case "add":
            return add(a, b);
        case "subtract":
            return subtract(a, b);
        case "multiply":
            return multiply(a, b);
        case "divide":
            return divide(a, b);
        default:
            return null;
    }
}

console.assert(calculate(2, 3, "add") === 5, "Add test failed");
console.assert(calculate(7, 2, "subtract") === 5, "Subtract test failed");
console.assert(calculate(4, 5, "multiply") === 20, "Multiply test failed");
console.assert(calculate(8, 2, "divide") === 4, "Divide test failed");
console.assert(calculate(8, 0, "divide") === null, "Divide by zero test failed");

console.log("All tests passed!");