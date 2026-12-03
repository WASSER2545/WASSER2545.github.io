// Category filter for the blog list. Without JavaScript every post stays visible.
{
  const filters = document.querySelector('.blog-filters');
  const items = Array.from(document.querySelectorAll('.post-list > li[data-category]'));

  if (filters && items.length) {
    const buttons = Array.from(filters.querySelectorAll('button[data-filter]'));

    const apply = value => {
      buttons.forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.filter === value));
      });
      items.forEach(item => {
        item.hidden = value !== 'all' && item.dataset.category !== value;
      });

      const url = new URL(location.href);
      if (value === 'all') url.searchParams.delete('category');
      else url.searchParams.set('category', value);
      history.replaceState(null, '', url);
    };

    filters.addEventListener('click', event => {
      const button = event.target.closest('button[data-filter]');
      if (button) apply(button.dataset.filter);
    });

    filters.hidden = false;

    const requested = new URLSearchParams(location.search).get('category');
    if (requested && buttons.some(button => button.dataset.filter === requested)) apply(requested);
  }
}
