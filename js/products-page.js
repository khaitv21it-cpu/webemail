document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  initFilter();
  initModal();
  document.querySelectorAll('.btn-add[data-id]').forEach(btn => {
    btn.addEventListener('click', () => Cart.add(parseInt(btn.dataset.id)));
  });
});

function productCardHTML(p, compact = false) {
  const badge = p.badge ? `<span class="product-badge">${p.badge}</span>` : '';
  return `
    <article class="product-card${compact ? ' product-card--compact' : ''}" data-id="${p.id}" data-category="${p.category}">
      <div class="product-card__img">
        ${badge}
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <div class="product-card__actions">
          <button class="btn-icon btn-view" data-id="${p.id}" title="Xem chi tiết">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
          </button>
          <button class="btn-icon btn-add" data-id="${p.id}" title="Thêm vào giỏ">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 6h15l-1.5 9h-12z"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>
          </button>
        </div>
      </div>
      <div class="product-card__body">
        <span class="product-card__cat">${p.category}</span>
        <h3 class="product-card__name">${p.name}</h3>
        <div class="product-card__price">
          <span class="price-current">${formatPrice(p.price)}</span>
          <span class="price-old">${formatPrice(p.oldPrice)}</span>
        </div>
      </div>
    </article>`;
}

function renderProducts(filter = 'all') {
  const grid = document.getElementById('products-grid');
  if (!grid) return;
  const list = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);
  grid.innerHTML = list.map(p => productCardHTML(p)).join('');
  bindProductEvents(grid);
}

function bindProductEvents(container) {
  container.querySelectorAll('.btn-view').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      openModal(parseInt(btn.dataset.id));
    });
  });
  container.querySelectorAll('.btn-add').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      Cart.add(parseInt(btn.dataset.id));
    });
  });
  container.querySelectorAll('.product-card__img').forEach(img => {
    img.addEventListener('click', () => {
      const card = img.closest('.product-card');
      if (card) openModal(parseInt(card.dataset.id));
    });
  });
}

function openModal(id) {
  const p = getProduct(id);
  if (!p) return;
  const specsHtml = Object.entries(p.specs)
    .map(([k, v]) => `<div class="spec-row"><dt>${k}</dt><dd>${v}</dd></div>`)
    .join('');
  document.getElementById('modal-body').innerHTML = `
    <div class="modal__img"><img src="${p.image}" alt="${p.name}"></div>
    <div class="modal__content">
      ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
      <span class="eyebrow">${p.category}</span>
      <h2>${p.name}</h2>
      <div class="modal__price">
        <span class="price-current">${formatPrice(p.price)}</span>
        <span class="price-old">${formatPrice(p.oldPrice)}</span>
      </div>
      <p class="modal__desc">${p.description}</p>
      <div class="modal__specs">${specsHtml}</div>
      ${p.usage ? `<p class="modal__usage"><strong>Hướng dẫn:</strong> ${p.usage}</p>` : ''}
      <div class="modal__actions">
        <button class="btn btn--navy btn-add" data-id="${p.id}">Thêm vào giỏ hàng</button>
        <button class="btn btn--ghost modal__close-btn">Đóng</button>
      </div>
    </div>`;
  const modal = document.getElementById('product-modal');
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  modal.querySelector('.btn-add')?.addEventListener('click', () => {
    Cart.add(id);
    closeModal();
    Cart.open();
  });
  modal.querySelector('.modal__close-btn')?.addEventListener('click', closeModal);
}

function closeModal() {
  const modal = document.getElementById('product-modal');
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  if (!document.getElementById('cart-drawer')?.classList.contains('is-open')) {
    document.body.style.overflow = '';
  }
}

function initModal() {
  const modal = document.getElementById('product-modal');
  if (!modal) return;
  modal.querySelector('.modal__overlay').addEventListener('click', closeModal);
  modal.querySelector('.modal__close').addEventListener('click', closeModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeModal();
      Cart.close();
    }
  });
}

function initFilter() {
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      renderProducts(tab.dataset.filter);
    });
  });
}
