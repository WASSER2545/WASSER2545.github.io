// Beyond Research scenes: each collection can be shown as a shelf or a
// timeline and filtered, and every item opens a notes panel. Without
// JavaScript the covers simply link out.
{
  // Old links such as /beyond/#jazz-fusion point at sections that now live
  // on a scene's own page; each hub card lists the sections its scene has.
  const hub = document.querySelector('.beyond-hub');
  let target = '';
  try {
    target = decodeURIComponent(location.hash.slice(1));
  } catch (error) {
    target = '';
  }
  if (hub && target && !document.getElementById(target)) {
    const card = Array.from(hub.querySelectorAll('[data-anchors]'))
      .find(link => link.dataset.anchors.split(' ').indexOf(target) >= 0);
    if (card) location.replace(card.href + location.hash);
  }

  const scene = document.querySelector('.beyond-scene');

  if (scene) {
    // ---- Collections: views and filter ----
    scene.querySelectorAll('.collection').forEach(collection => {
      const shelf = collection.querySelector('.collection-shelf');
      const timeline = collection.querySelector('.collection-timeline');
      const controls = collection.querySelector('.collection-controls');
      const count = collection.querySelector('.collection-count');
      if (!shelf || !timeline || !controls) return;

      const unit = collection.dataset.unit || 'items';
      const total = shelf.querySelectorAll('.collection-item').length;
      let group = 'all';
      let view = 'shelf';

      const press = (attribute, value) => {
        controls.querySelectorAll(`button[${attribute}]`).forEach(button => {
          button.setAttribute('aria-pressed', String(button.getAttribute(attribute) === value));
        });
      };

      const matches = entry => {
        const item = entry.querySelector('.collection-item');
        return group === 'all' || (item && item.dataset.group === group);
      };

      const render = () => {
        shelf.hidden = view !== 'shelf';
        timeline.hidden = view !== 'timeline';

        let shown = 0;
        shelf.querySelectorAll(':scope > li').forEach(entry => {
          entry.hidden = !matches(entry);
          if (!entry.hidden) shown += 1;
        });

        timeline.querySelectorAll('.timeline-year').forEach(year => {
          let visible = 0;
          year.querySelectorAll('li').forEach(entry => {
            entry.hidden = !matches(entry);
            if (!entry.hidden) visible += 1;
          });
          // Years with nothing to show shrink to a tick on the axis.
          year.classList.toggle('is-quiet', visible === 0);
        });

        if (count) count.textContent = group === 'all' ? `${total} ${unit}` : `${shown} of ${total} ${unit}`;
      };

      controls.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button) return;
        if (button.dataset.group) {
          group = button.dataset.group;
          press('data-group', group);
        }
        if (button.dataset.view) {
          view = button.dataset.view;
          press('data-view', view);
        }
        render();
      });

      controls.hidden = false;
      render();
    });

    // ---- Notes panel ----
    const dialog = scene.querySelector('.scene-notes');

    if (dialog && typeof dialog.showModal === 'function') {
      const find = selector => dialog.querySelector(selector);
      const cover = find('.notes-cover img');
      const title = find('#notes-title');
      const byline = find('.notes-by');
      const note = find('.notes-text');
      const pick = find('.notes-pick');
      const pickName = find('.notes-pick strong');
      const play = find('.notes-play');
      const source = find('.notes-source');
      const more = find('.notes-more');
      const player = find('.notes-player');
      const position = find('.notes-position');
      const previous = find('.notes-prev');
      const next = find('.notes-next');
      const panelName = find('.scene-eyebrow').textContent.trim().toLowerCase();
      let current = null;

      // Links the panel can play in the page, by host. To add a service, give
      // its name and how to turn a link into an embeddable one.
      const players = {
        'music.apple.com': {
          name: 'Apple Music',
          embed: url => {
            url.hostname = 'embed.music.apple.com';
            url.searchParams.set('theme', document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
            return url.href;
          },
        },
      };

      const playerFor = href => {
        if (!href) return null;
        let url;
        try {
          url = new URL(href);
        } catch (error) {
          return null;
        }
        const service = players[url.hostname];
        return service ? { name: service.name, embed: () => service.embed(url) } : null;
      };

      const outbound = (link, text) => {
        link.textContent = `${text} `;
        const arrow = document.createElement('span');
        arrow.setAttribute('aria-hidden', 'true');
        arrow.textContent = '↗';
        link.append(arrow);
        link.setAttribute('aria-label', `${text} (opens in a new tab)`);
      };

      const items = Array.from(scene.querySelectorAll('.collection-item[data-title]'));
      items.forEach(item => {
        item.setAttribute('aria-haspopup', 'dialog');
        item.setAttribute('aria-label', `${item.dataset.title} by ${item.dataset.by}: ${panelName}`);
        const icon = item.querySelector('.item-open');
        if (icon) icon.textContent = '+';
      });

      // Items the reader can currently see, in page order.
      const visibleItems = () => items.filter(item => item.offsetParent !== null);

      const clearPlayer = () => {
        player.textContent = '';
        player.hidden = true;
      };

      const show = item => {
        const data = item.dataset;
        current = item;

        cover.src = data.cover;
        title.textContent = data.title;
        byline.textContent = `${data.by} · ${data.year}`;

        note.textContent = data.note || '';
        note.hidden = !data.note;
        pickName.textContent = data.pick || '';
        pick.hidden = !data.pick;

        clearPlayer();
        const service = playerFor(data.play);
        play.hidden = !service;
        source.hidden = !service;
        if (service) {
          source.href = data.play;
          outbound(source, `Open in ${service.name}`);
        }

        more.hidden = !data.moreUrl;
        if (data.moreUrl) {
          more.href = data.moreUrl;
          outbound(more, data.moreLabel || 'More about this');
        }

        const list = visibleItems();
        position.textContent = `${list.indexOf(item) + 1} / ${list.length}`;
        previous.disabled = list.length < 2;
        next.disabled = list.length < 2;
      };

      const step = delta => {
        const list = visibleItems();
        if (!current || list.length < 2) return;
        const index = list.indexOf(current);
        show(list[(index + delta + list.length) % list.length]);
      };

      scene.addEventListener('click', event => {
        const item = event.target.closest('.collection-item[data-title]');
        if (!item || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        show(item);
        dialog.showModal();
        document.documentElement.classList.add('notes-open');
      });

      // The player loads only when asked for.
      play.addEventListener('click', () => {
        const service = current && playerFor(current.dataset.play);
        if (!service) return;

        const frame = document.createElement('iframe');
        frame.src = service.embed();
        frame.title = `${current.dataset.title} on ${service.name}`;
        frame.allow = 'autoplay *; encrypted-media *; clipboard-write';
        frame.setAttribute('sandbox', 'allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation');

        player.textContent = '';
        player.append(frame);
        player.hidden = false;
        play.hidden = true;
      });

      find('.notes-close').addEventListener('click', () => dialog.close());
      previous.addEventListener('click', () => step(-1));
      next.addEventListener('click', () => step(1));

      // Click on the backdrop closes; arrow keys move between items.
      dialog.addEventListener('click', event => {
        if (event.target !== dialog) return;
        const box = dialog.getBoundingClientRect();
        const inside = event.clientX >= box.left && event.clientX <= box.right &&
          event.clientY >= box.top && event.clientY <= box.bottom;
        if (!inside) dialog.close();
      });
      dialog.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          step(-1);
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          step(1);
        }
      });

      dialog.addEventListener('close', () => {
        clearPlayer();
        document.documentElement.classList.remove('notes-open');
        if (current && current.offsetParent !== null) current.focus({ preventScroll: true });
      });
    }
  }
}
