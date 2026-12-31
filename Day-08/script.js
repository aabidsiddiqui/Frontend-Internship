const helloButton = document.getElementById("helloBtn");
const message = document.getElementById("message");

helloButton.addEventListener("click", function () {
  message.textContent = "Hello! Thanks for visiting my portfolio.";
});
