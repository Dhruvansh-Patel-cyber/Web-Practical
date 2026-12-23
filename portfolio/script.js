// Show a greeting when the button is clicked; click again to hide it
const button = document.getElementById("messageBtn");
const message = document.getElementById("message");

button.addEventListener("click", function () {
  if (message.textContent === "") {
    message.textContent = "Hello! Thanks for visiting my portfolio.";
    button.textContent = "Hide Message";
  } else {
    message.textContent = "";
    button.textContent = "Say Hello";
  }
});
