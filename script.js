const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");
tabs.forEach(tab => tab.addEventListener("click", () => {
  tabs.forEach(item => item.classList.toggle("active", item === tab));
  panels.forEach(panel => panel.classList.toggle("active", panel.id === tab.dataset.target));
  window.scrollTo({top: document.querySelector(".tabs").offsetTop - 8, behavior:"smooth"});
}));
const sideButtons = document.querySelectorAll(".side-btn");
const sideContents = document.querySelectorAll(".side-content");
sideButtons.forEach(button => button.addEventListener("click", () => {
  sideButtons.forEach(item => item.classList.toggle("active", item === button));
  sideContents.forEach(content => content.classList.toggle("active", content.id === button.dataset.side));
}));
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") ? "☀" : "◐";
  themeToggle.setAttribute("aria-label", document.body.classList.contains("dark") ? "Switch to light mode" : "Switch to dark mode");
});