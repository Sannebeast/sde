function calculate(a, b, operation) {
    if (operation === "add") {
        console.log("Adding numbers...");
        return a + b;
    } else if (operation === "subtract") {
        console.log("Subtracting numbers...");
        return a - b;
    } else if (operation === "multiply") {
        console.log("Multiplying numbers...");
        return a * b;
    } else if (operation === "divide") {
        console.log("Dividing numbers...");
        if (b === 0) {
            console.log("Cannot divide by zero!");
            return null;
        }
        return a / b;
    } else {
        console.log("Unknown operation!");
        return null;
    }
}

