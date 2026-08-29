const root = document.documentElement;
const themeButton = document.querySelector(".theme-button");
const themeIcon = themeButton.querySelector("span");
const themeLabel = themeButton.querySelector(".theme-label");

function setTheme(theme) {
  const isDark = theme === "dark";
  root.dataset.theme = isDark ? "dark" : "light";
  themeIcon.textContent = isDark ? "☾" : "☀︎";
  themeLabel.textContent = isDark ? "ダーク" : "ライト";
  themeButton.setAttribute("aria-pressed", String(isDark));
}

const initialTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
  ? "dark"
  : "light";
setTheme(initialTheme);

themeButton.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

function updateClock() {
  const now = new Date();
  document.querySelector("#current-time").textContent = new Intl.DateTimeFormat(
    "ja-JP",
    { hour: "2-digit", minute: "2-digit", second: "2-digit" },
  ).format(now);
}

document.querySelector("#current-year").textContent = String(
  new Date().getFullYear(),
);
updateClock();
window.setInterval(updateClock, 1000);

