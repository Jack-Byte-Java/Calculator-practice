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

let displayArray = [];

const buttons = [
  "x",
  "/",
  "-",
  "+",
  "9",
  "8",
  "7",
  "6",
  "5",
  "4",
  "3",
  "2",
  "1",
  "0",
  "=",
  "C",
];

const body = document.getElementsByTagName("body")[0];

const calculator = document.createElement("div");
calculator.setAttribute("id", "calculator");

const display = document.createElement("div");
display.setAttribute("id", "display");
calculator.appendChild(display);

const buttonContainer = document.createElement("div");
buttonContainer.setAttribute("id", "buttons");

for (let i = 0; i < buttons.length; i++) {
  const calculatorButton = document.createElement("button");
  calculatorButton.className = "button";
  calculatorButton.innerText = buttons[i];
  calculatorButton.setAttribute("id", buttons[i]);
  buttons[i] !== "C" && buttons[i] !== "="
    ? calculatorButton.addEventListener("click", (e) => {
        display.innerText = display.innerText + e.target.innerText;
        displayArray.push(e.target.innerText);
      })
    : calculatorButton.addEventListener("click", () => {
        display.innerHTML = "";
        displayArray = [];
      });
  buttonContainer.appendChild(calculatorButton);
}

calculator.appendChild(buttonContainer);

body.appendChild(calculator);
