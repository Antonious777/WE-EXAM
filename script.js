const textEl = document.querySelector(".text h2");
const baseText = "i'm ";

// phrases to cycle through
const roles = [
  "Antony Heshmat Isaac",
  "a Senior Frontend"
];

let roleIndex = 0;
let i = 0;
let deleting = false;

function typeEffect() {
  const currentRole = roles[roleIndex];

  if (!deleting && i <= currentRole.length) {
    // typing
    textEl.textContent = baseText + currentRole.substring(0, i);
    i++;
    setTimeout(typeEffect, 100);
  } else if (deleting && i >= 0) {
    // deleting
    textEl.textContent = baseText + currentRole.substring(0, i);
    i--;
    setTimeout(typeEffect, 100);
  } else if (!deleting && i > currentRole.length) {
    // pause before deleting
    deleting = true;
    setTimeout(typeEffect, 1000);
  } else if (deleting && i < 0) {
    // move to next role
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    i = 0;
    setTimeout(typeEffect, 500);
  }
}

typeEffect();



document.addEventListener("DOMContentLoaded", () => {
  const homeBtn = document.getElementById("homeBtn");

  homeBtn.addEventListener("click", function (e) {
    e.preventDefault(); // stop immediate navigation

    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });

    // After 600ms (0.6s), navigate to home
    setTimeout(() => {
      window.location.href = homeBtn.href;
    }, 600);
  });
});


// Wait for the DOM to load
document.addEventListener("DOMContentLoaded", function() {
  const scrollHome = document.getElementById("scrollHome"); // get h6 element
  const homeSection = document.getElementById("home");      // target section

  if (scrollHome && homeSection) {
    scrollHome.addEventListener("click", function() {
      // Scroll to #home smoothly
      homeSection.scrollIntoView({ behavior: "smooth" });
    });
  }
});











