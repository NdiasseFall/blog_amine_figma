// Simple mobile nav toggle
const menu = document.querySelector(".menu-burger");
const xmark = document.querySelector(".menu-cross");
const nav = document.querySelector("nav");
menu.addEventListener("click", () => {
    xmark.classList.remove("hidden");
    menu.classList.add("hidden");
    nav.classList.remove("invisible");
});
xmark.addEventListener("click", () => {
    menu.classList.remove("hidden");
    xmark.classList.add("hidden");
    nav.classList.add("invisible");
});
