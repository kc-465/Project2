// Page theme switch, changes page from dark and light modes, depending on which is active; code recycled from week 11 walkthrough.
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", ()=> {
    const root = document.documentElement;
    const goDark = root.getAttribute("data-bs-theme") !== "dark";
    root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
    themeBtn.textContent = goDark ? "Light Mode" : "Dark Mode";
    themeBtn.setAttribute("aria-pressed", goDark);
})

// Provides functionality to a detail hiding button, hiding the hardware/software used; code recycled from week 11 walkthrough.
const noteA = document.querySelector("#noteA");
const noteB = document.querySelector("#noteB");
const noteBtn = document.querySelector("#noteBtn");

noteBtn.addEventListener("click", () => {
    const isHiddenA = noteA.classList.toggle("d-none");
    const isHiddenB = noteB.classList.toggle("d-none");
    noteBtn.textContent = isHiddenA ? "Show Tools Used" : "Hide Tools Used";
    noteBtn.setAttribute("aria-expanded", !isHiddenA);
    noteBtn.setAttribute("aria-expanded", !isHiddenB);
});