
let count = 0;

const countDisplay = document.querySelector("#count");

// Plus button
document.querySelector("#plusBtn").addEventListener("click", () => {
    count++;
    countDisplay.textContent = count;
});

// Minus button
document.querySelector("#minusBtn").addEventListener("click", () => {
    count--;
    countDisplay.textContent = count;
});

// Reset button
document.querySelector("#resetBtn").addEventListener("click", () => {
    count = 0;
    countDisplay.textContent = count;
});

// Dark mode
document.querySelector("#themeBtn").addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

// Add student name
document.querySelector("#nameForm").addEventListener("submit", (event) => {
    event.preventDefault();

    const input = document.querySelector("#nameInput");
    const name = input.value.trim();

    if (name === "") return;

    const listItem = document.createElement("li");
    listItem.textContent = name;

    document.querySelector("#nameList").append(listItem);

    input.value = "";
});
