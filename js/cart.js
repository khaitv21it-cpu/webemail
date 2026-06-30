const Cart = {
  items: [],
  step: 'cart',

  init() {
    try {
      const saved = localStorage.getItem('beautyroom_cart');
      if (saved) this.items = JSON.parse(saved);
    } catch (_) {
      this.items = [];
    }
    this.ensureCheckoutUI();
    this.bindEvents();
    this.render();
    this.updateBadge();
  },

  ensureCheckoutUI() {
    const panel = document.querySelector('.cart-drawer__panel');
    if (!panel || document.getElementById('cart-step-cart')) return;

    const header = panel.querySelector('.cart-drawer__header');
    const body = panel.querySelector('.cart-drawer__body');
    const footer = panel.querySelector('.cart-drawer__footer');

    const cartStep = document.createElement('div');
    cartStep.id = 'cart-step-cart';
    cartStep.className = 'cart-step';
    cartStep.append(header, body, footer);

    const checkoutStep = document.createElement('div');
    checkoutStep.id = 'cart-step-checkout';
    checkoutStep.className = 'cart-step';
    checkoutStep.hidden = true;
    checkoutStep.innerHTML = `
      <div class="checkout-header">
        <button type="button" class="checkout-back" id="checkout-back" aria-label="Quay lại giỏ hàng">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <h2>Thanh toán</h2>
      </div>
      <div class="checkout-body">
        <div class="checkout-summary" id="checkout-summary"></div>
        <form class="checkout-form" id="checkout-form">
          <div class="form-group">
            <label for="checkout-name">Họ và tên *</label>
            <input type="text" id="checkout-name" name="name" required placeholder="Nguyễn Thị Lan">
          </div>
          <div class="form-group">
            <label for="checkout-phone">Số điện thoại *</label>
            <input type="tel" id="checkout-phone" name="phone" required placeholder="0901 xxx xxx">
          </div>
          <div class="form-group">
            <label for="checkout-email">Email *</label>
            <input type="email" id="checkout-email" name="email" required placeholder="email@example.com">
          </div>
          <div class="form-group">
            <label for="checkout-address">Địa chỉ giao hàng *</label>
            <textarea id="checkout-address" name="address" required placeholder="Số nhà, đường, quận, thành phố..."></textarea>
          </div>
          <div class="form-group">
            <label for="checkout-payment">Phương thức thanh toán *</label>
            <select id="checkout-payment" name="payment" required>
              <option value="cod">Thanh toán khi nhận hàng (COD)</option>
              <option value="bank">Chuyển khoản ngân hàng</option>
              <option value="momo">Ví MoMo / ZaloPay</option>
            </select>
          </div>
          <div class="form-group">
            <label for="checkout-note">Ghi chú đơn hàng</label>
            <textarea id="checkout-note" name="note" placeholder="Giao giờ hành chính, gói quà..."></textarea>
          </div>
        </form>
      </div>
      <div class="checkout-footer">
        <button type="submit" form="checkout-form" class="btn btn--navy btn--full" id="checkout-submit">Xác nhận đặt hàng</button>
      </div>`;

    const successStep = document.createElement('div');
    successStep.id = 'cart-step-success';
    successStep.className = 'cart-step';
    successStep.hidden = true;
    successStep.innerHTML = `
      <div class="order-success">
        <div class="order-success__icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>
        </div>
        <h2>Đặt hàng thành công!</h2>
        <p>Cảm ơn bạn đã mua sắm tại The Beauty Room. Chúng tôi sẽ liên hệ xác nhận đơn hàng trong thời gian sớm nhất.</p>
        <p class="order-id" id="order-id"></p>
        <button type="button" class="btn btn--navy btn--full" id="order-success-close">Tiếp tục mua sắm</button>
      </div>`;

    panel.innerHTML = '';
    panel.append(cartStep, checkoutStep, successStep);
  },

  save() {
    localStorage.setItem('beautyroom_cart', JSON.stringify(this.items));
  },

  add(id, qty = 1) {
    const product = typeof getProduct === 'function' ? getProduct(id) : null;
    if (!product) return;
    const existing = this.items.find(i => i.id === id);
    if (existing) {
      existing.qty += qty;
    } else {
      this.items.push({ id, qty });
    }
    this.save();
    this.render();
    this.updateBadge();
    showToast(`Đã thêm "${product.name}" vào giỏ hàng`);
  },

  remove(id) {
    this.items = this.items.filter(i => i.id !== id);
    this.save();
    this.render();
    this.updateBadge();
  },

  setQty(id, qty) {
    const item = this.items.find(i => i.id === id);
    if (!item) return;
    if (qty <= 0) {
      this.remove(id);
    } else {
      item.qty = qty;
      this.save();
      this.render();
      this.updateBadge();
    }
  },

  getCount() {
    return this.items.reduce((sum, i) => sum + i.qty, 0);
  },

  getSubtotal() {
    return this.items.reduce((sum, i) => {
      const p = typeof getProduct === 'function' ? getProduct(i.id) : null;
      return sum + (p ? p.price * i.qty : 0);
    }, 0);
  },

  clear() {
    this.items = [];
    this.save();
    this.render();
    this.updateBadge();
  },

  updateBadge() {
    const count = this.getCount();
    const el = document.getElementById('cart-count');
    const drawerCount = document.getElementById('cart-drawer-count');
    if (el) {
      el.textContent = count;
      el.classList.toggle('is-visible', count > 0);
    }
    if (drawerCount) drawerCount.textContent = `(${count})`;
  },

  showStep(step) {
    this.step = step;
    document.getElementById('cart-step-cart')?.toggleAttribute('hidden', step !== 'cart');
    document.getElementById('cart-step-checkout')?.toggleAttribute('hidden', step !== 'checkout');
    document.getElementById('cart-step-success')?.toggleAttribute('hidden', step !== 'success');
  },

  open() {
    this.showStep('cart');
    const drawer = document.getElementById('cart-drawer');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  },

  close() {
    const drawer = document.getElementById('cart-drawer');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (this.step === 'success') this.showStep('cart');
    }, 400);
  },

  openCheckout() {
    if (this.items.length === 0) return;
    this.renderCheckoutSummary();
    this.showStep('checkout');
  },

  renderCheckoutSummary() {
    const el = document.getElementById('checkout-summary');
    if (!el) return;
    const subtotal = this.getSubtotal();
    const shipping = subtotal >= 300000 ? 0 : 30000;
    const total = subtotal + shipping;
    const itemLines = this.items.map(item => {
      const p = getProduct(item.id);
      return p ? `${p.name} × ${item.qty}` : '';
    }).filter(Boolean).join('<br>');

    el.innerHTML = `
      <h4>Đơn hàng của bạn</h4>
      <div class="checkout-summary__items">${itemLines}</div>
      <div class="checkout-summary__row" style="margin-top:12px"><span>Tạm tính</span><span>${formatPrice(subtotal)}</span></div>
      <div class="checkout-summary__row"><span>Phí vận chuyển</span><span>${shipping === 0 ? 'Miễn phí' : formatPrice(shipping)}</span></div>
      <div class="checkout-summary__row"><span>Tổng thanh toán</span><strong>${formatPrice(total)}</strong></div>`;
  },

  submitOrder(form) {
    const orderId = 'TBR' + Date.now().toString().slice(-8);
    document.getElementById('order-id').textContent = `Mã đơn hàng: ${orderId}`;
    this.clear();
    this.showStep('success');
    form.reset();
    showToast('Đặt hàng thành công! Cảm ơn bạn.');
  },

  render() {
    const container = document.getElementById('cart-items');
    const footer = document.getElementById('cart-footer');
    const subtotalEl = document.getElementById('cart-subtotal');
    if (!container) return;

    if (this.items.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M6 6h15l-1.5 9h-12z"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>
          <p>Giỏ hàng trống</p>
          <span>Hãy thêm sản phẩm Maybelline yêu thích của bạn</span>
        </div>`;
      if (footer) footer.style.display = 'none';
      return;
    }

    if (footer) footer.style.display = '';

    container.innerHTML = this.items.map(item => {
      const p = getProduct(item.id);
      if (!p) return '';
      return `
        <div class="cart-item" data-id="${p.id}">
          <img src="${p.image}" alt="${p.name}">
          <div class="cart-item__info">
            <h4>${p.name}</h4>
            <span class="cart-item__price">${formatPrice(p.price)}</span>
            <div class="cart-item__qty">
              <button class="qty-btn qty-minus" data-id="${p.id}" aria-label="Giảm">−</button>
              <span>${item.qty}</span>
              <button class="qty-btn qty-plus" data-id="${p.id}" aria-label="Tăng">+</button>
            </div>
          </div>
          <button class="cart-item__remove" data-id="${p.id}" aria-label="Xóa">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>`;
    }).join('');

    if (subtotalEl) subtotalEl.textContent = formatPrice(this.getSubtotal());
  },

  bindEvents() {
    document.getElementById('cart-open')?.addEventListener('click', () => this.open());
    document.getElementById('cart-close')?.addEventListener('click', () => this.close());
    document.getElementById('cart-overlay')?.addEventListener('click', () => this.close());
    document.getElementById('cart-continue')?.addEventListener('click', () => this.close());
    document.getElementById('cart-checkout')?.addEventListener('click', () => this.openCheckout());

    document.getElementById('checkout-back')?.addEventListener('click', () => this.showStep('cart'));
    document.getElementById('order-success-close')?.addEventListener('click', () => this.close());

    document.getElementById('checkout-form')?.addEventListener('submit', e => {
      e.preventDefault();
      if (this.items.length === 0) return;
      this.submitOrder(e.target);
    });

    document.getElementById('cart-items')?.addEventListener('click', e => {
      const minus = e.target.closest('.qty-minus');
      const plus = e.target.closest('.qty-plus');
      const remove = e.target.closest('.cart-item__remove');
      if (minus) {
        const id = parseInt(minus.dataset.id);
        const item = this.items.find(i => i.id === id);
        if (item) this.setQty(id, item.qty - 1);
      }
      if (plus) {
        const id = parseInt(plus.dataset.id);
        const item = this.items.find(i => i.id === id);
        if (item) this.setQty(id, item.qty + 1);
      }
      if (remove) this.remove(parseInt(remove.dataset.id));
    });
  }
};

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('is-visible'), 3500);
}
