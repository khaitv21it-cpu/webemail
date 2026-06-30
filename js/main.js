document.addEventListener('DOMContentLoaded', () => {
  Cart.init();
  renderProducts();
  renderCarousel();
  initHeroSlider();
  initModal();
  initNav();
  initFilter();
  initCategoryFilter();
  initMisc();
});

/* ── Product card HTML ── */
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

function renderCarousel() {
  const el = document.getElementById('bestseller-carousel');
  if (!el) return;
  const items = BESTSELLER_IDS.map(id => getProduct(id)).filter(Boolean);
  el.innerHTML = items.map(p => productCardHTML(p, true)).join('');
  bindProductEvents(el);

  let offset = 0;
  const prev = document.getElementById('carousel-prev');
  const next = document.getElementById('carousel-next');

  function scrollBy(dir) {
    const card = el.querySelector('.product-card');
    if (!card) return;
    const step = card.offsetWidth + 20;
    offset = Math.max(0, Math.min(offset + dir * step, el.scrollWidth - el.clientWidth));
    el.scrollTo({ left: offset, behavior: 'smooth' });
  }

  prev?.addEventListener('click', () => scrollBy(-1));
  next?.addEventListener('click', () => scrollBy(1));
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

/* ── Modal ── */
function openModal(id) {
  const p = getProduct(id);
  if (!p) return;

  const specsHtml = Object.entries(p.specs)
    .map(([k, v]) => `<div class="spec-row"><dt>${k}</dt><dd>${v}</dd></div>`)
    .join('');

  document.getElementById('modal-body').innerHTML = `
    <div class="modal__img">
      <img src="${p.image}" alt="${p.name}">
    </div>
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
  modal.querySelector('.modal__overlay').addEventListener('click', closeModal);
  modal.querySelector('.modal__close').addEventListener('click', closeModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeModal();
      Cart.close();
    }
  });
}

/* ── Hero Slider ── */
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero__slide');
  const dotsContainer = document.getElementById('hero-dots');
  if (!slides.length) return;

  let current = 0;
  let timer;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'hero__dot' + (i === 0 ? ' is-active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('.hero__dot');

  function goTo(index) {
    slides[current].classList.remove('is-active');
    dots[current].classList.remove('is-active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('is-active');
    dots[current].classList.add('is-active');
    resetTimer();
  }

  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 6000);
  }

  document.getElementById('hero-prev')?.addEventListener('click', () => goTo(current - 1));
  document.getElementById('hero-next')?.addEventListener('click', () => goTo(current + 1));
  resetTimer();
}

/* ── Filter ── */
function initFilter() {
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      renderProducts(tab.dataset.filter);
    });
  });
}

function initCategoryFilter() {
  document.querySelectorAll('.cat-block').forEach(block => {
    block.addEventListener('click', e => {
      e.preventDefault();
      const filter = block.dataset.filter;
      document.querySelectorAll('.filter-tab').forEach(t => {
        t.classList.toggle('is-active', t.dataset.filter === filter);
      });
      renderProducts(filter);
      document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* ── Nav & misc ── */
function initNav() {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');
  toggle?.addEventListener('click', () => {
    nav.classList.toggle('is-open');
    toggle.classList.toggle('is-open');
  });
  nav?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle?.classList.remove('is-open');
    });
  });

  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  });
}

function initMisc() {
  document.querySelectorAll('.btn-add[data-id]').forEach(btn => {
    btn.addEventListener('click', () => Cart.add(parseInt(btn.dataset.id)));
  });

  document.getElementById('copy-code')?.addEventListener('click', () => {
    navigator.clipboard?.writeText('BEAUTY15');
    showToast('Đã sao chép mã BEAUTY15');
  });

  document.getElementById('newsletter-form')?.addEventListener('submit', e => {
    e.preventDefault();
    showToast('Cảm ơn bạn đã đăng ký!');
    e.target.reset();
  });

  const backTop = document.getElementById('back-top');
  window.addEventListener('scroll', () => {
    backTop?.classList.toggle('is-visible', window.scrollY > 600);
  });
  backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}
