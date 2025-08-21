// Toggle sidebar open/close
const styleSwitcherToggler = document.querySelector(".style-switcher-toggler");
styleSwitcherToggler.addEventListener("click", () => {
  document.querySelector(".style-switcher").classList.toggle("open");
});

// Close sidebar on scroll
window.addEventListener("scroll", () => {
  if (document.querySelector(".style-switcher").classList.contains("open")) {
    document.querySelector(".style-switcher").classList.remove("open");
  }
});

// 🎨 Theme color switching
const alternateStyles = document.querySelectorAll(".alternate-style");
function setActiveStyle(color) {
  alternateStyles.forEach((style) => {
    if (color === style.getAttribute("title")) {
      style.removeAttribute("disabled");
    } else {
      style.setAttribute("disabled", "true");
    }
  });
}

// 🌙 Day/Night toggle
const dayNight = document.querySelector(".day-night");
dayNight.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  updateIcon();
});

// Update icon based on current theme
function updateIcon() {
  const icon = dayNight.querySelector("i");
  if (document.body.classList.contains("dark")) {
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-moon");
  } else {
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
  }
}

// Initialize theme and icon on page load
window.addEventListener("load", () => {
  // Start in dark mode
  document.body.classList.add("dark");
  // Set correct icon
  updateIcon();
});

