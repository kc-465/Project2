// Page theme switch, changes page from dark and light modes, depending on which is active; code recycled from week 11 walkthrough.
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", ()=> {
    const root = document.documentElement;
    const goDark = root.getAttribute("data-bs-theme") !== "dark";
    root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
    themeBtn.textContent = goDark ? "Light Mode" : "Dark Mode";
    themeBtn.setAttribute("aria-pressed", goDark);
})

const hostDebug = "http://127.0.0.1:5500/";
const hostLive = "https://kc-465.github.io/Project2/";
console.log(window.location.href);

// JS function that checks for the main page. I've obtained this code from a forum post written in 2012 ("https://stackoverflow.com/questions/9578348/best-way-to-execute-js-only-on-specific-page").
if (window.location.href == hostDebug + 'index.html') {
    // Card template, has HTML data written out with Bootstrap 6 detailing where necessary; code recycled from week 11 walkthrough.
    function cardHTML(item) {
        return `
        <div class="col-12 md:col-6 lg:col-4 p-5">
            <div class="card h-100">
                <div class="card-body d-flex flex-column">
                    <h3 class="card-title">${item.title}</h3>
                    <p>${item.category} - ${item.dates}</p>
                    <p>${item.description}</p>
                    <div class="row">
                        <button type="button" class="col-6 btn-solid theme-primary" data-bs-toggle="dialog" data-bs-target="${item.tag}" disabled>
                            Read More
                        <button>
                        <button type="button" class="col-6 btn-solid theme-primary save-btn" data-id="${item.id}" aria-pressed="false">
                            Save
                        </button>
                    </div>
                </div>
            </div>
        </div>`;
    } 

// Draws data from data.js and displays them in a predefined section; code recycled from week 11 walkthrough.
const tourList = document.querySelector("#tourList");
tourList.innerHTML = items.map(cardHTML).join("");

// Card saving feature; code recycled from week 11 walkthrough.
const savedIds = [];
const savedCount = document.querySelector("#savedCount");

tourList.addEventListener("click", event => {
const btn = event.target.closest(".save-btn");
    
if (!btn) return;
    const id = Number(btn.dataset.id);
    const isSaved = btn.classList.toggle("is-saved");
    btn.textContent = isSaved ? "Saved" : "Save";
    btn.setAttribute("aria-pressed", isSaved);
    
    if (isSaved) {
        savedIds.push(id);
    } else {
        savedIds.splice(savedIds.indexOf(id), 1);
    }
    savedCount.textContent = savedIds.length;
});
}
// Same JS page-checking function mentioned, but modified for GitHub pages use.
if (window.location.href == hostLive + 'index.html') {
    function cardHTML(item) {
        return `
        <div class="col-12 md:col-6 lg:col-4 p-5">
            <div class="card h-100">
                <div class="card-body d-flex flex-column">
                    <h3 class="card-title">${item.title}</h3>
                    <p>${item.category} - ${item.dates}</p>
                    <p>${item.description}</p>
                    <div class="row">
                        <button type="button" class="col-6 btn-solid theme-primary" data-bs-toggle="dialog" data-bs-target="${item.tag}" disabled>
                            Read More
                        <button>
                        <button type="button" class="col-6 btn-solid theme-primary save-btn" data-id="${item.id}" aria-pressed="false">
                            Save
                        </button>
                    </div>
                </div>
            </div>
        </div>`;
    } 

const tourList = document.querySelector("#tourList");
tourList.innerHTML = items.map(cardHTML).join("");

const savedIds = [];
const savedCount = document.querySelector("#savedCount");

tourList.addEventListener("click", event => {
const btn = event.target.closest(".save-btn");
    
if (!btn) return;
    const id = Number(btn.dataset.id);
    const isSaved = btn.classList.toggle("is-saved");
    btn.textContent = isSaved ? "Saved" : "Save";
    btn.setAttribute("aria-pressed", isSaved);
    
    if (isSaved) {
        savedIds.push(id);
    } else {
        savedIds.splice(savedIds.indexOf(id), 1);
    }
    savedCount.textContent = savedIds.length;
});
}

// JS function that checks for the detail page. See first comment instance for code source.
if (window.location.href == hostDebug + 'detail.html') {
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
}
// Same JS page-checking function mentioned, but modified for GitHub pages use.
if (window.location.href == hostLive + 'detail.html') {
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
}