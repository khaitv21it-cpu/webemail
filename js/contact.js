document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('contact-form')?.addEventListener('submit', e => {
    e.preventDefault();
    showToast('Cảm ơn bạn! Chúng tôi sẽ phản hồi trong vòng 24 giờ.');
    e.target.reset();
  });
});
