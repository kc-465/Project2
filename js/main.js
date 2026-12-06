// - Dark mode button (#themeBtn): switch data-bs-theme on <html>
//   between "light" and "dark", change its text, and update aria-pressed.
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", ()=> {
    const root = document.documentElement;
    const goDark = root.getAttribute("data-bs-theme") !== "dark";
    root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
    themeBtn.textContent = goDark ? "Light Mode" : "Dark Mode";
    themeBtn.setAttribute("aria-pressed", goDark);
})


// - cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".
function cardHTML(item) {
    return `
    <div class="col-12 md:col-6 lg:col-4 p-5">
        <div class="card h-100">
            <div class="card-body d-flex flex-column">
                <h3 class="card-title">${item.title}</h3>
                <p>${item.category} - ${item.dates}</p>
                <p>${item.description}</p>
                <div class="row">
                    <button type="button" class="col-6 btn-solid theme-primary" data-id="${item.id}" aria-pressed="false">
                        Read More
                    </button>
                    <button type="button" class="col-6 btn-solid theme-primary save-btn" data-id="${item.id}" aria-pressed="false">
                        Save
                    </button>
                </div>
            </div>
        </div>
    </div>`;
}

// - Draw the cards into #tourList with map and join.
const tourList = document.querySelector("#tourList");
tourList.innerHTML = items.map(cardHTML).join("");

// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.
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

// - Hide note button (#noteBtn): toggle the class d-none on #note,
//   change the button text between "Hide note" and "Show note",
//   and update aria-expanded.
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