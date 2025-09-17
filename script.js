// Form validation
document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault(); // stop form from submitting
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  if (name === "" || email === "") {
    alert("Please fill in all fields.");
  } else {
    alert("Thank you, " + name + "! Your message has been sent.");
  }
});

// Example: Dark Mode Toggle
const toggleBtn = document.createElement("button");
toggleBtn.textContent = "Dark Mode";
document.body.prepend(toggleBtn);

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Dark Mode Style
const style = document.createElement("style");
style.textContent = `
  .dark-mode {
    background: #121212;
    color: #f5f5f5;
  }
`;
document.head.append(style);
