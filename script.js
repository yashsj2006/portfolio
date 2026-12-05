// Portfolio Interactive Features (script.js)

// 1. Dark / Light Mode Toggle
const themeToggleBtn = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
  themeToggleBtn.textContent = "Light Mode";
  themeToggleBtn.setAttribute("aria-pressed", "true");
}

themeToggleBtn.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-mode");
  themeToggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
  themeToggleBtn.setAttribute("aria-pressed", String(isDark));
  localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
});

// 2. Contact Form Validation (Empty or Invalid Email Check)
const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const feedbackEl = document.getElementById("form-feedback");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  emailInput.classList.remove("input-error");
  feedbackEl.className = "form-feedback";
  feedbackEl.textContent = "";

  const emailValue = emailInput.value.trim();

  if (emailValue === "") {
    emailInput.classList.add("input-error");
    feedbackEl.classList.add("error");
    feedbackEl.textContent = "Error: Email address cannot be empty.";
    emailInput.focus();
    return;
  }

  if (!emailPattern.test(emailValue)) {
    emailInput.classList.add("input-error");
    feedbackEl.classList.add("error");
    feedbackEl.textContent = "Error: Please enter a valid email address (e.g., name@example.com).";
    emailInput.focus();
    return;
  }

  if (nameInput.value.trim() === "" || messageInput.value.trim() === "") {
    feedbackEl.classList.add("error");
    feedbackEl.textContent = "Error: Please fill in both your name and message.";
    return;
  }

  feedbackEl.classList.add("success");
  feedbackEl.textContent = `Thank you, ${nameInput.value.trim()}! Your message has been validated.`;
  contactForm.reset();
});

// 3. Back-to-Top Button on Scroll
const backToTopBtn = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
  if (window.scrollY > 250) {
    backToTopBtn.classList.add("visible");
  } else {
    backToTopBtn.classList.remove("visible");
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
