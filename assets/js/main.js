// Dark / light mode: the button switches it and the browser remembers the choice.
const root = document.documentElement;
const themeButton = document.getElementById("theme-toggle");

function readSavedTheme() {
  try {
    return localStorage.getItem("theme");
  } catch (error) {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem("theme", theme);
  } catch (error) {
    // Private mode can block storage; the switch still works for this visit.
  }
}

const savedTheme = readSavedTheme();
if (savedTheme) {
  root.dataset.theme = savedTheme;
}

themeButton.addEventListener("click", function () {
  const systemIsDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = root.dataset.theme === "dark" || (!root.dataset.theme && systemIsDark);
  const newTheme = isDark ? "light" : "dark";
  root.dataset.theme = newTheme;
  saveTheme(newTheme);
});

// Phone menu: the ☰ button opens and closes the links.
const menuButton = document.getElementById("menu-toggle");
const nav = document.getElementById("site-nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", open);
  menuButton.textContent = open ? "✕" : "☰";
}

menuButton.addEventListener("click", function () {
  setMenu(!nav.classList.contains("open"));
});

// Close the menu after picking a section.
const navLinks = nav.querySelectorAll("a");
for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function () {
    setMenu(false);
  });
}

// Contact form: checks each field, then opens the visitor's email app with the message filled in.
const contactForm = document.getElementById("contact-form");
const contactStatus = document.getElementById("contact-status");
const contactEmail = "mauriciomedinape7a@gmail.com";

function showFieldError(input, message) {
  document.getElementById(input.id + "-error").textContent = message;
  input.setAttribute("aria-invalid", message ? "true" : "false");
}

function validateContactForm() {
  const name = contactForm.elements.name;
  const email = contactForm.elements.email;
  const message = contactForm.elements.message;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  showFieldError(name, name.value.trim() === "" ? "Please enter your name." : "");
  showFieldError(email, emailPattern.test(email.value.trim()) ? "" : "Please enter a valid email address.");
  showFieldError(message, message.value.trim().length < 10 ? "Please write at least 10 characters." : "");

  const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
  if (firstInvalid) {
    firstInvalid.focus();
    return false;
  }
  return true;
}

function buildMailto(name, email, message) {
  const subject = "Message from " + name;
  const body = message + "\n\n— " + name + " (" + email + ")";
  return "mailto:" + contactEmail + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
}

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  contactStatus.textContent = "";
  if (!validateContactForm()) {
    return;
  }

  const name = contactForm.elements.name.value.trim();
  const email = contactForm.elements.email.value.trim();
  const message = contactForm.elements.message.value.trim();
  contactStatus.textContent = "Opening your email app… thanks, " + name + "!";
  window.location.href = buildMailto(name, email, message);
  contactForm.reset();
});
