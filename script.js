// IMAGE SLIDER
let images = ["img1.jpg", "img2.jpg", "img3.jpg"];
let i = 0;

setInterval(() => {
  let banner = document.getElementById("banner");
  if (banner) {
    banner.src = images[i];
    i = (i + 1) % images.length;
  }
}, 3000);

// CALCULATOR
function calculateTrip() {
  let dest = document.getElementById("destination").value;
  let people = document.getElementById("people").value;
  let days = document.getElementById("days").value;

  let total = dest * people * days;

  document.getElementById("result").innerText =
    "Total Cost: $" + total;
}

// FORM VALIDATION
function validateForm() {
  let email = document.getElementById("email").value;

  if (!email.includes("@")) {
    alert("Invalid email");
    return false;
  }
  return true;
}