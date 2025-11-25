const add = (a, b) => {
  let ans = a + b;
  return ans.toString();
};

const subtract = (a, b) => {
  let ans = a - b;
  return ans.toString();
};

const multiply = (a, b) => {
  let ans = a * b;
  return ans.toString();
};

const divide = (a, b) => {
  if (b === 0) return "Nice try :)";
  let ans = Math.round(a / b * 100) / 100;
  return ans.toString();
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

let total = 0;

let operator = "";

let lastButton = "";

const buttons = [
  "*",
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
display.innerText = "0";
calculator.appendChild(display);

const buttonContainer = document.createElement("div");
buttonContainer.setAttribute("id", "buttons");

for (let i = 0; i < buttons.length; i++) {
  const calculatorButton = document.createElement("button");
  calculatorButton.classList.add("button");

  if (!isNaN(buttons[i])) {
    calculatorButton.classList.add("number");
  } else if (buttons[i] !== "C" && buttons[i] !== "=") {
    calculatorButton.classList.add("operator");
  } else if (buttons[i] !== "C") {
    calculatorButton.classList.add("equals");
  } else {
    calculatorButton.classList.add("clear");
  }

  calculatorButton.innerText = buttons[i];
  calculatorButton.setAttribute("id", buttons[i]);

  calculatorButton.classList.contains("number")
    ? calculatorButton.addEventListener("click", (e) => {
        if (
          operator ||
          (!operator && display.innerText === "0") ||
          lastButton === "equals"
        ) {
          display.innerText = e.target.innerText;
        } else {
          display.innerText = display.innerText + e.target.innerText;
        }
        lastButton = "number";
      })
    : calculatorButton.classList.contains("operator")
    ? calculatorButton.addEventListener("click", () => {
        if (operator && lastButton === "number") {
          display.innerText = operate(
            total,
            operator,
            Number(display.innerText)
          );
        }
        total = Number(display.innerText);
        operator = calculatorButton.innerText;
        lastButton = "operator";
      })
    : calculatorButton.classList.contains("equals")
    ? calculatorButton.addEventListener("click", () => {
        display.innerText = operator
          ? operate(total, operator, Number(display.innerText))
          : display.innerText;
        total = Number(display.innerText);
        operator = "";
        lastButton = "equals";
      })
    : calculatorButton.addEventListener("click", () => {
        total = 0;
        operator = "";
        display.innerText = "0";
        lastButton = "clear";
      });
  buttonContainer.appendChild(calculatorButton);
}

calculator.appendChild(buttonContainer);

body.appendChild(calculator);
