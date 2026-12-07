const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');
function showMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
}
toggle?.addEventListener('click', () => showMenu(toggle.getAttribute('aria-expanded') !== 'true'));
navigation?.addEventListener('click', event => {
  if (event.target.closest('a')) showMenu(false);
});

const filters = document.querySelector('.filters, .alt-filter-group');
if (filters) {
  filters.hidden = false;
  filters.addEventListener('click', event => {
    const selected = event.target.closest('[data-filter]');
    if (!selected) return;
    for (const button of filters.querySelectorAll('button')) {
      button.classList.toggle('is-active', button === selected);
      button.setAttribute('aria-pressed', String(button === selected));
    }
    for (const project of document.querySelectorAll('.project-row')) {
      project.hidden = selected.dataset.filter !== 'all' && project.dataset.category !== selected.dataset.filter;
    }
  });
}
