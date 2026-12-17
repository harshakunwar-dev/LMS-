const sidebar = document.querySelector(".sidebar");
const menuButton = document.querySelector(".menu-button");
const toast = document.querySelector(".toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

menuButton.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", (event) => {
    event.preventDefault();
    document.querySelectorAll(".nav-item").forEach((nav) => nav.classList.remove("active"));
    item.classList.add("active");
    sidebar.classList.remove("open");
    showToast(`${item.dataset.view} selected`);
  });
});

document.querySelectorAll(".continue-button, .round-arrow, .primary-button").forEach((button) => {
  button.addEventListener("click", () => showToast("Opening your lesson"));
});

document.querySelector(".search input").addEventListener("keydown", (event) => {
  if (event.key === "Enter") showToast(`Searching for "${event.currentTarget.value}"`);
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.querySelector(".search input").focus();
  }
});
