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

let total = 0;

let operator = "";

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
        if (operator || (!operator && display.innerText === "0")) {
          display.innerText = e.target.innerText;
        } else {
          display.innerText = display.innerText + e.target.innerText;
        }
      })
    : calculatorButton.classList.contains("operator")
    ? calculatorButton.addEventListener("click", () => {
        if (operator) {
          display.innerText = operate(
            total,
            operator,
            Number(display.innerText)
          );
        }
        total = Number(display.innerText);
        operator = calculatorButton.innerText;
      })
    : calculatorButton.classList.contains("equals")
    ? calculatorButton.addEventListener("click", () => {
        display.innerText = operator
          ? operate(total, operator, Number(display.innerText)).toString()
          : display.innerText;
        total = Number(display.innerText);
        operator = "";
      })
    : calculatorButton.addEventListener("click", () => {
        total = 0;
        operator = "";
        display.innerText = "0";
      });
  buttonContainer.appendChild(calculatorButton);
}

calculator.appendChild(buttonContainer);

body.appendChild(calculator);
