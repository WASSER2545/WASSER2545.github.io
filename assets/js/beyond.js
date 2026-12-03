// Beyond Research: shelf/timeline views, an artist filter, and a liner-notes
// panel for each record. Without JavaScript the covers simply link out.
{
  const room = document.querySelector('.listening-room');

  if (room) {
    const shelf = room.querySelector('.record-shelf');
    const timeline = room.querySelector('.record-timeline');
    const controls = room.querySelector('.record-controls');
    const count = room.querySelector('.record-count');

    // ---- Views and artist filter ----
    if (shelf && timeline && controls) {
      const total = shelf.querySelectorAll('.record').length;
      let artist = 'all';
      let view = 'shelf';

      const press = (attribute, value) => {
        controls.querySelectorAll(`button[${attribute}]`).forEach(button => {
          button.setAttribute('aria-pressed', String(button.getAttribute(attribute) === value));
        });
      };

      const matches = item => {
        const record = item.querySelector('.record');
        return artist === 'all' || (record && record.dataset.artistKey === artist);
      };

      const render = () => {
        shelf.hidden = view !== 'shelf';
        timeline.hidden = view !== 'timeline';

        let shown = 0;
        shelf.querySelectorAll(':scope > li').forEach(item => {
          item.hidden = !matches(item);
          if (!item.hidden) shown += 1;
        });

        timeline.querySelectorAll('.timeline-year').forEach(year => {
          let visible = 0;
          year.querySelectorAll('li').forEach(item => {
            item.hidden = !matches(item);
            if (!item.hidden) visible += 1;
          });
          // Years with nothing to show shrink to a tick on the axis.
          year.classList.toggle('is-quiet', visible === 0);
        });

        if (count) count.textContent = artist === 'all' ? `${total} albums` : `${shown} of ${total} albums`;
      };

      controls.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button) return;
        if (button.dataset.artist) {
          artist = button.dataset.artist;
          press('data-artist', artist);
        }
        if (button.dataset.view) {
          view = button.dataset.view;
          press('data-view', view);
        }
        render();
      });

      controls.hidden = false;
      render();
    }

    // ---- Liner notes ----
    const dialog = room.querySelector('.liner-notes');

    if (dialog && typeof dialog.showModal === 'function') {
      const find = selector => dialog.querySelector(selector);
      const cover = find('.liner-cover img');
      const title = find('#liner-title');
      const artistLine = find('.liner-artist');
      const note = find('.liner-note');
      const track = find('.liner-track');
      const trackName = find('.liner-track strong');
      const play = find('.liner-play');
      const apple = find('.liner-apple');
      const more = find('.liner-more');
      const player = find('.liner-player');
      const position = find('.liner-position');
      const previous = find('.liner-prev');
      const next = find('.liner-next');
      let current = null;

      const records = Array.from(room.querySelectorAll('.record[data-title]'));
      records.forEach(record => {
        record.setAttribute('aria-haspopup', 'dialog');
        record.setAttribute('aria-label', `${record.dataset.title} by ${record.dataset.artist}: liner notes`);
        const icon = record.querySelector('.record-open');
        if (icon) icon.textContent = '+';
      });

      // Records the reader can currently see, in page order.
      const visibleRecords = () => records.filter(record => record.offsetParent !== null);

      const clearPlayer = () => {
        player.textContent = '';
        player.hidden = true;
      };

      const show = record => {
        const data = record.dataset;
        current = record;

        cover.src = data.cover;
        title.textContent = data.title;
        artistLine.textContent = `${data.artist} · ${data.year}`;

        note.textContent = data.note || '';
        note.hidden = !data.note;
        trackName.textContent = data.track || '';
        track.hidden = !data.track;

        clearPlayer();
        play.hidden = !data.appleMusic;
        apple.hidden = !data.appleMusic;
        if (data.appleMusic) apple.href = data.appleMusic;

        more.hidden = !data.moreUrl;
        if (data.moreUrl) {
          const label = data.moreLabel || 'More about this record';
          more.href = data.moreUrl;
          more.textContent = `${label} ↗`;
          more.setAttribute('aria-label', `${label} (opens in a new tab)`);
        }

        const list = visibleRecords();
        position.textContent = `${list.indexOf(record) + 1} / ${list.length}`;
        previous.disabled = list.length < 2;
        next.disabled = list.length < 2;
      };

      const step = delta => {
        const list = visibleRecords();
        if (!current || list.length < 2) return;
        const index = list.indexOf(current);
        show(list[(index + delta + list.length) % list.length]);
      };

      room.addEventListener('click', event => {
        const record = event.target.closest('.record[data-title]');
        if (!record || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        show(record);
        dialog.showModal();
        document.documentElement.classList.add('liner-open');
      });

      // The Apple Music player loads only when asked for.
      play.addEventListener('click', () => {
        if (!current || !current.dataset.appleMusic) return;
        const source = new URL(current.dataset.appleMusic);
        source.hostname = 'embed.music.apple.com';
        source.searchParams.set('theme', document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

        const frame = document.createElement('iframe');
        frame.src = source.href;
        frame.title = `${current.dataset.title} on Apple Music`;
        frame.allow = 'autoplay *; encrypted-media *; clipboard-write';
        frame.setAttribute('sandbox', 'allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation');

        player.textContent = '';
        player.append(frame);
        player.hidden = false;
        play.hidden = true;
      });

      find('.liner-close').addEventListener('click', () => dialog.close());
      previous.addEventListener('click', () => step(-1));
      next.addEventListener('click', () => step(1));

      // Click on the backdrop closes; arrow keys move between records.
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
        document.documentElement.classList.remove('liner-open');
        if (current && current.offsetParent !== null) current.focus({ preventScroll: true });
      });
    }
  }
}
