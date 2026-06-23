"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const a = Number(process.argv[2]);
const b = Number(process.argv[3]);
const operation = process.argv[4];
function calculate(operation, a, b) {
    switch (operation) {
        case "add":
            return a + b;
        case "subtract":
            return a - b;
        case "multiply":
            return a * b;
        case "divide":
            return a / b;
        default:
            return 0;
    }
}
console.log(calculate(operation, a, b));
//# sourceMappingURL=calculator.js.map