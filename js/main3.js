// Page theme switch, changes page from dark and light modes, depending on which is active; code recycled from week 11 walkthrough.
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", ()=> {
    const root = document.documentElement;
    const goDark = root.getAttribute("data-bs-theme") !== "dark";
    root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
    themeBtn.textContent = goDark ? "Light Mode" : "Dark Mode";
    themeBtn.setAttribute("aria-pressed", goDark);
})