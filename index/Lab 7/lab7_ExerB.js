// ===== Form progress bar =====
// Each of the 4 fields is worth 25%.
const fields = document.querySelectorAll("#signup input, #signup select");
const bar = document.getElementById("bar");
const percentText = document.getElementById("percent");
const message = document.getElementById("message");
const form = document.getElementById("signup");

// Counts the filled fields and updates the bar, text and message
function updateProgress() {
  let filled = 0;
  fields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filled++;
    }
  });
  const percent = filled * 25;
  bar.style.width = percent + "%";
  percentText.textContent = percent + "%";
  message.textContent = (percent === 100) ? "Ready to submit!" : "";
}

// "input" fires when typing or clearing; "change" covers the select box
fields.forEach(function (field) {
  field.addEventListener("input", updateProgress);
  field.addEventListener("change", updateProgress);
});

// ===== Submit: show a thank-you message and reset the form =====
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stay on the page (browser has already checked required fields)
  form.reset();
  updateProgress();
  message.textContent = "Thank you for joining KampusFit!";
});

// Set the starting state
updateProgress();
