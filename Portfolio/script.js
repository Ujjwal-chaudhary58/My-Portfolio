window.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = new FormData(form);
    const action = form.getAttribute("action");
    fetch(action, {
      method: "POST",
      body: data,
      headers: {
        Accept: "application/json",
      },
    }).then((response) => {
      if (response.ok) {
        alert("✅ Message sent successfully!");
        form.reset();
      } else {
        alert("❌ There was a problem sending your message.");
      }
    });
  });
});

const toggleBtn = document.getElementById("toggle-skills-btn");
const hiddenSkills = document.querySelectorAll(".hidden-skill");

toggleBtn.addEventListener("click", () => {
  hiddenSkills.forEach((skill) => {
    skill.style.display =
      skill.style.display === "none" || skill.style.display === ""
        ? "block"
        : "none";
  });

  toggleBtn.textContent =
    hiddenSkills[0].style.display === "block" ? "Show Less" : "Show All Skills";
});


