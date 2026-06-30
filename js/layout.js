function initLayout() {
  Cart.init();
  initNav();
  initBackTop();
  setActiveNav();
}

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
    header?.classList.toggle('is-scrolled', window.scrollY > 40);
  });
}

function setActiveNav() {
  const page = document.body.dataset.page;
  if (!page) return;
  document.querySelectorAll('.nav a[data-page]').forEach(a => {
    a.classList.toggle('is-active', a.dataset.page === page);
  });
}

function initBackTop() {
  const backTop = document.getElementById('back-top');
  if (!backTop) return;
  window.addEventListener('scroll', () => {
    backTop.classList.toggle('is-visible', window.scrollY > 600);
  });
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function initNewsletter() {
  document.getElementById('newsletter-form')?.addEventListener('submit', e => {
    e.preventDefault();
    showToast('Cảm ơn bạn đã đăng ký!');
    e.target.reset();
  });
}

document.addEventListener('DOMContentLoaded', initLayout);
