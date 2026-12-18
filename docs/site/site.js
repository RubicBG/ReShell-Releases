// The list of pages: opens on a narrow screen, and keeps its place from page to page.
const list = document.getElementById('list');
const button = document.getElementById('pages');
button.addEventListener('click', () => button.setAttribute('aria-expanded', String(list.classList.toggle('open'))));
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && list.classList.contains('open')) { button.click(); button.focus(); }
});
try {
    list.scrollTop = Number(sessionStorage.getItem('reshell-list') ?? 0);
    addEventListener('pagehide', () => sessionStorage.setItem('reshell-list', String(list.scrollTop)));
} catch { /* no storage: the list starts from the top */ }
const here = list.querySelector('[aria-current]');
if (here) {
    const a = here.getBoundingClientRect();
    const b = list.getBoundingClientRect();
    if (a.top < b.top || a.bottom > b.bottom) here.scrollIntoView({ block: 'center' });
}
