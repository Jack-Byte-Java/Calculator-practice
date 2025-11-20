const add = (a, b) => {
    return a + b;
};

const subtract = (a, b) => {
    return a - b;
};

const multiply = (a, b) => {
    return a * b;
};

const divide = (a, b) => {
    return a / b;
};

let num1 = 0;
let op = "";
let num2 = 0;

const operate = (num1, op, num2) => {
    switch (op) {
        case "+":
            return add(num1, num2);
        case "-":
            return subtract(num1, num2);
        case "*":
            return multiply(num1, num2);
        case "/":
            return divide(num1, num2);
    }
};

const topSymbols = ["AC", "C", "/"];

const middleSymbols = [
    "7",
    "8",
    "9",
    "*",
    "4",
    "5",
    "6",
    "-",
    "1",
    "2",
    "3",
    "+",
];

const bottomSymbols = ["0", ".", "="];

const body = document.body;

const calculator = document.createElement("div");

const topContainer = document.createElement("div");
topContainer.setAttribute("id", "top");

const middleContainer = document.createElement("div");
middleContainer.setAttribute("id", "middle");

const bottomContainer = document.createElement("div");
bottomContainer = document.createAttribute("id", "bottom");

calculator.appendChild(topContainer);
calculator.appendChild(middleContainer);
calculator.appendChild(bottomContainer);

body.appendChild(body);
