const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultText = document.getElementById("result");

function calculate(operation) {
  // Check that both boxes contain a number
  if (num1Input.value === "" || num2Input.value === "") {
    resultText.textContent = "Please enter both numbers.";
    return;
  }

  const a = Number(num1Input.value);
  const b = Number(num2Input.value);
  let result;

  if (operation === "add") {
    result = a + b;
  } else if (operation === "subtract") {
    result = a - b;
  } else if (operation === "multiply") {
    result = a * b;
  } else if (operation === "divide") {
    if (b === 0) {
      resultText.textContent = "Cannot divide by zero.";
      return;
    }
    result = a / b;
  }

  // Remove tiny rounding errors, e.g. 0.1 + 0.2
  resultText.textContent = "Result: " + Number(result.toPrecision(12));
}

// Run calculate() when any button is clicked
document.querySelectorAll("button").forEach(function (button) {
  button.addEventListener("click", function () {
    calculate(button.dataset.op);
  });
});
