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
