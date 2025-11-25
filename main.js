const add = (a, b) => {
  let ans = Math.round((a + b) * 100000) / 100000;
  return ans.toString();
};

const subtract = (a, b) => {
  let ans = Math.round((a - b) * 100000) / 100000;
  return ans.toString();
};

const multiply = (a, b) => {
  let ans = Math.round(a * b * 100000) / 100000;
  return ans.toString();
};

const divide = (a, b) => {
  if (b === 0) return "Nice try :)";
  let ans = Math.round((a / b) * 100000) / 100000;
  return ans.toString();
};

const handleNumberClick = (number) => {
  if (
    lastButton === "" ||
    lastButton === "equals" ||
    lastButton === "operator"
  ) {
    display.innerText = number;
    decimalPlace = false;
  } else {
    display.innerText = display.innerText + number;
  }
  lastButton = "number";
};

const handleOperatorClick = (op) => {
  if (operator && lastButton === "number") {
    display.innerText = operate(total, operator, Number(display.innerText));
  }
  total = Number(display.innerText);
  operator = op;
  lastButton = "operator";
  decimalPlace = false;
};

const handleEqualsClick = () => {
  display.innerText = operator
    ? operate(total, operator, Number(display.innerText))
    : display.innerText;
  total = Number(display.innerText);
  operator = "";
  lastButton = "equals";
};

const handleDecimalClick = () => {
  if (!decimalPlace) {
    decimalPlace = true;
    display.innerText =
      lastButton === "operator" ? "0." : display.innerText + ".";
  }
  lastButton = "decimal";
};

const handleDeleteClick = () => {
  if (display.innerText.length > 0) {
    let displayArray = display.innerText.split("");
    let lastSymbol = displayArray.pop();
    display.innerText = displayArray.join("");
    if (lastSymbol === ".") {
      decimalPlace = false;
    }
    if (lastButton === "operator") {
      total = Number(display.innerText);
    }
  }
};

const handleClearClick = () => {
  total = 0;
  operator = "";
  display.innerText = "0";
  decimalPlace = false;
  lastButton = "";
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

let decimalPlace = false;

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
  ".",
  "DEL",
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

  if (buttons[i] === "C") {
    calculatorButton.classList.add("clear");
  } else if (buttons[i] === "=") {
    calculatorButton.classList.add("equals");
  } else if (buttons[i] === ".") {
    calculatorButton.classList.add("decimal");
  } else if (buttons[i] === "DEL") {
    calculatorButton.classList.add("delete");
  } else if (!isNaN(buttons[i])) {
    calculatorButton.classList.add("number");
  } else {
    calculatorButton.classList.add("operator");
  }

  calculatorButton.innerText = buttons[i];
  calculatorButton.setAttribute("id", buttons[i]);

  calculatorButton.classList.contains("number")
    ? calculatorButton.addEventListener("click", (e) =>
        handleNumberClick(e.target.innerText)
      )
    : calculatorButton.classList.contains("operator")
    ? calculatorButton.addEventListener("click", (e) =>
        handleOperatorClick(e.target.innerText)
      )
    : calculatorButton.classList.contains("equals")
    ? calculatorButton.addEventListener("click", handleEqualsClick)
    : calculatorButton.classList.contains("decimal")
    ? calculatorButton.addEventListener("click", handleDecimalClick)
    : calculatorButton.classList.contains("delete")
    ? calculatorButton.addEventListener("click", handleDeleteClick)
    : calculatorButton.addEventListener("click", handleClearClick);
  buttonContainer.appendChild(calculatorButton);
}

calculator.appendChild(buttonContainer);

body.appendChild(calculator);

//TODO: move all the event listener function into it's own separate functions then
// pass in the function to the click and keydown events
body.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    handleClearClick();
  } else if (e.key === "=") {
    handleEqualsClick();
  } else if (e.key === ".") {
    handleDecimalClick();
  } else if (e.key === "Backspace") {
    handleDeleteClick();
  } else if (!isNaN(e.key)) {
    handleNumberClick(e.key);
  } else if (buttons.includes(e.key)) {
    handleOperatorClick(e.key);
  }
  console.log(e.key, e.key in buttons);
  console.log(typeof e.key);
});
