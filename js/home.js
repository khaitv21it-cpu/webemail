document.addEventListener('DOMContentLoaded', () => {
  renderCarousel();
  initHeroSlider();
  initMisc();
});

function productCardHTML(p, compact = false) {
  const badge = p.badge ? `<span class="product-badge">${p.badge}</span>` : '';
  return `
    <article class="product-card${compact ? ' product-card--compact' : ''}" data-id="${p.id}">
      <a href="products.html" class="product-card__img">
        ${badge}
        <img src="${p.image}" alt="${p.name}" loading="lazy">
      </a>
      <div class="product-card__body">
        <span class="product-card__cat">${p.category}</span>
        <h3 class="product-card__name"><a href="products.html">${p.name}</a></h3>
        <div class="product-card__price">
          <span class="price-current">${formatPrice(p.price)}</span>
          <span class="price-old">${formatPrice(p.oldPrice)}</span>
        </div>
      </div>
    </article>`;
}

function renderCarousel() {
  const el = document.getElementById('bestseller-carousel');
  if (!el) return;
  const items = BESTSELLER_IDS.map(id => getProduct(id)).filter(Boolean);
  el.innerHTML = items.map(p => productCardHTML(p, true)).join('');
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
    restartKenBurns(slides[current]);
    resetTimer();
  }

  function restartKenBurns(slide) {
    const img = slide.querySelector('.hero__bg img');
    if (!img) return;
    img.style.animation = 'none';
    void img.offsetWidth;
    img.style.animation = '';
  }
  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 6000);
  }
  document.getElementById('hero-prev')?.addEventListener('click', () => goTo(current - 1));
  document.getElementById('hero-next')?.addEventListener('click', () => goTo(current + 1));
  resetTimer();
}

function initMisc() {
  document.getElementById('copy-code')?.addEventListener('click', () => {
    navigator.clipboard?.writeText('BEAUTY15');
    showToast('Đã sao chép mã BEAUTY15');
  });
  initNewsletter();
}
