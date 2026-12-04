function cardHTML(item) {
  return `
  <div class="col-12 md:col-6 lg:col-4">
      <div class="card h-100">
          <div class="card-body d-flex flex-column">
              <h3 class="card-title">${item.title}</h3>
              <p>${item.category} · ${priceLabel(item.price)}</p>
              <button type="button" class="btn-solid theme-primary mt-auto save-btn"
                  data-id="${item.id}" aria-pressed="false">Save</button>
          </div>
      </div>
  </div>`;
}