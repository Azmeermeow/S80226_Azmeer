// ===== Slideshow: changes the picture every 3 seconds =====
let slideIndex = 0;
function showSlides() {
  // Fix: the class name is "slide", not "slides"
  let slides = document.getElementsByClassName("slide");
  // Hide every slide first
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) { slideIndex = 1; }
  // Fix: array positions start at 0, so subtract 1
  slides[slideIndex - 1].style.display = "block";
  // Fix: pass the function itself, do not call it
  setTimeout(showSlides, 3000);
}
showSlides();

// ===== Progress bar: Join button adds 10% each click =====
let progress = 0;
const bar = document.getElementById("bar");
const percentText = document.getElementById("percent");
const message = document.getElementById("message");
const joinBtn = document.getElementById("join");   // Fix: id is "join"
const resetBtn = document.getElementById("reset");

// Updates the bar, the percentage text, the message and the Join button
function updateProgress() {
  bar.style.width = progress + "%";                 // Fix: add the % unit
  percentText.textContent = progress + "%";
  if (progress >= 100) {
    message.textContent = "Registration full!";
    joinBtn.disabled = true;
  } else {
    message.textContent = "";
    joinBtn.disabled = false;
  }
}

joinBtn.addEventListener("click", function () {
  if (progress < 100) {                             // Fix: stop at 100
    progress += 10;
    updateProgress();
  }
});

// Reset button: back to 0% and re-enable Join
resetBtn.addEventListener("click", function () {
  progress = 0;
  updateProgress();
});

// ===== FAQ: every question opens and closes independently =====
const buttons = document.querySelectorAll(".collapsible"); // Fix: added the dot
buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    // The answer panel is the element right after the button
    const panel = btn.nextElementSibling;
    if (panel.style.display === "block") {          // Fix: === instead of =
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
});
