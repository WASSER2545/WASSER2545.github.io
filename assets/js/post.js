// Keep the same section links in a desktop sidebar and a mobile disclosure.
const articleContents = document.querySelector('.article-toc details');
if (articleContents) {
  const desktopArticle = window.matchMedia('(min-width: 1024px)');
  articleContents.open = desktopArticle.matches;
  desktopArticle.addEventListener('change', event => {
    articleContents.open = event.matches;
  });
}

// Wide tables scroll within the article, leaving the reading column in place.
document.querySelectorAll('.blog-article #markdown-content table').forEach(table => {
  const wrapper = document.createElement('div');
  wrapper.className = 'article-table';
  wrapper.tabIndex = 0;
  wrapper.setAttribute('role', 'region');
  wrapper.setAttribute('aria-label', 'Article table');
  table.before(wrapper);
  wrapper.append(table);
});

// Section links: a "#" after each heading copies a link to that section.
{
  const headings = Array.from(
    document.querySelectorAll('.blog-article #markdown-content h2[id], .blog-article #markdown-content h3[id]')
  );

  headings.forEach(heading => {
    const anchor = document.createElement('a');
    anchor.className = 'heading-anchor';
    anchor.href = `#${heading.id}`;
    anchor.textContent = '#';
    anchor.setAttribute('aria-label', `Copy link to section: ${heading.textContent.trim()}`);
    anchor.addEventListener('click', event => {
      event.preventDefault();
      history.replaceState(null, '', `#${heading.id}`);
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(location.href).then(() => {
        anchor.classList.add('is-copied');
        setTimeout(() => anchor.classList.remove('is-copied'), 1600);
      }).catch(() => {});
    });
    heading.append(anchor);
  });

  // Highlight the table-of-contents entry for the section being read.
  const tocLinks = new Map();
  document.querySelectorAll('.article-toc a[href^="#"]').forEach(link => {
    tocLinks.set(decodeURIComponent(link.hash.slice(1)), link);
  });
  const sections = headings.filter(heading => tocLinks.has(heading.id));

  if (sections.length) {
    let activeLink = null;
    const setActive = link => {
      if (link === activeLink) return;
      if (activeLink) {
        activeLink.classList.remove('is-active');
        activeLink.removeAttribute('aria-current');
      }
      activeLink = link;
      if (activeLink) {
        activeLink.classList.add('is-active');
        activeLink.setAttribute('aria-current', 'location');
      }
    };

    const update = () => {
      // A section is current once its heading reaches the top third of the window.
      const threshold = window.innerHeight * 0.3;
      let current = null;
      for (const heading of sections) {
        if (heading.getBoundingClientRect().top <= threshold) current = heading;
        else break;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) current = sections[sections.length - 1];
      setActive(current ? tocLinks.get(current.id) : null);
    };

    let pending = false;
    window.addEventListener('scroll', () => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        pending = false;
        update();
      });
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }
}
