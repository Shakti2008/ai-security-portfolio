const menu = document.getElementById('menu');
const links = document.getElementById('links');
if (menu && links) {
  function setOpen(open) {
    menu.setAttribute('aria-expanded', String(open));
    links.classList.toggle('open', open);
  }
  menu.addEventListener('click', () => setOpen(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true' && menu.getClientRects().length) {
      setOpen(false);
      menu.focus();
    }
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    setOpen(false);
    if (menu.getClientRects().length) menu.focus();
  }));
  window.matchMedia('(max-width:1100px)').addEventListener('change', () => setOpen(false));
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
