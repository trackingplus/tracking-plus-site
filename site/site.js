const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');
if (menu && navigation) {
  menu.hidden = false;
  document.documentElement.classList.add('has-menu');
  function closeMenu() { menu.setAttribute('aria-expanded', 'false'); navigation.classList.remove('is-open'); }
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open)); navigation.classList.toggle('is-open', open);
  });
  navigation.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); } });
}
document.querySelectorAll('a[href^="tel:"]').forEach(link => {
  link.addEventListener('click', () => { if (typeof window.gtag === 'function') window.gtag('event', 'phone_click', {link_url: link.href}); });
});
