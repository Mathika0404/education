// Change navbar styles on scroll
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (nav) {
    nav.classList.toggle('window-scroll', window.scrollY > 0);
  }
});

// Show/Hide FAQ
const faqs = document.querySelectorAll('.faq');

faqs.forEach(faq => {
  faq.addEventListener('click', () => {
    faq.classList.toggle('open');

    // Change icon
    const icon = faq.querySelector('.faq__icon i');
    if (icon) {
      if (icon.classList.contains('uil-plus')) {
        icon.className = 'uil uil-minus';
      } else {
        icon.className = 'uil uil-plus';
      }
    }
  });
});

// Show/Hide nav menu
const menu = document.querySelector('.nav__menu');
const menuBtn = document.querySelector('#open-menu-btn');
const closeBtn = document.querySelector('#close-menu-btn');

if (menu && menuBtn && closeBtn) {
  menuBtn.addEventListener('click', () => {
    menu.style.display = 'flex';
    closeBtn.style.display = 'inline-block';
    menuBtn.style.display = 'none';
  });

  const closeNav = () => {
    menu.style.display = 'none';
    closeBtn.style.display = 'none';
    menuBtn.style.display = 'inline-block';
  };

  closeBtn.addEventListener('click', closeNav);
}
