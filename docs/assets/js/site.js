/* =====================================================================
   JPPrison Docs — theme behaviour
   No dependencies. Everything is progressive enhancement.
   ===================================================================== */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var body = doc.body;

  var script = doc.querySelector('script[src$="site.js"]');
  var SITE_ROOT = script ? new URL('../../', script.src) : new URL('/', location.href);
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }
  function store(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
    } catch (e) { /* private mode */ }
    return null;
  }

  /* ---------------------------------------------------------------- icons */
  var FILLED = { github: true };
  function paintIcons(ctx) {
    $$('[data-i]', ctx).forEach(function (el) {
      if (el.getAttribute('data-painted') === '1') return;
      var name = el.getAttribute('data-i');
      if (!name) return;
      var svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('focusable', 'false');
      if (FILLED[name]) svg.classList.add('ico__fill');
      var use = doc.createElementNS('http://www.w3.org/2000/svg', 'use');
      use.setAttribute('href', '#i-' + name);
      svg.appendChild(use);
      el.appendChild(svg);
      el.setAttribute('data-painted', '1');
    });
  }

  /* -------------------------------------------------------------- theme */
  var themeToggle = $('[data-theme-toggle]');
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeToggle) themeToggle.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
    $$('meta[name="theme-color"]').forEach(function (m) {
      var media = m.getAttribute('media') || '';
      if (media.indexOf('dark') !== -1) m.setAttribute('content', theme === 'light' ? '#faf7f2' : '#0b0908');
    });
  }
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      store('jpp-theme', next);
      applyTheme(next);
    });
  }
  applyTheme(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

  /* --------------------------------------------------------- header state */
  var header = $('[data-header]');
  var progress = $('[data-progress]');
  var toTop = $('[data-totop]');
  function onScroll() {
    var y = window.scrollY || doc.documentElement.scrollTop;
    if (header) header.classList.toggle('is-scrolled', y > 8);
    var max = doc.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
    if (toTop) toTop.hidden = y < 700;
    spy();
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () { ticking = false; onScroll(); });
  }, { passive: true });

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ------------------------------------------------------------ mobile nav */
  var drawer = $('[data-drawer]');
  var navToggle = $('[data-nav-toggle]');
  function toggleDrawer(open) {
    if (!drawer) return;
    var isOpen = drawer.classList.contains('is-open');
    if (open === isOpen) return;
    if (open) {
      drawer.hidden = false;
      body.classList.add('is-locked');
      requestAnimationFrame(function () { drawer.classList.add('is-open'); });
      if (navToggle) navToggle.setAttribute('aria-expanded', 'true');
      var first = $('[data-nav-close]', drawer);
      if (first) first.focus();
    } else {
      drawer.classList.remove('is-open');
      body.classList.remove('is-locked');
      if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
      setTimeout(function () { drawer.hidden = true; }, reduceMotion ? 0 : 280);
    }
  }
  if (navToggle) navToggle.addEventListener('click', function () { toggleDrawer(true); });
  $$('[data-nav-close]').forEach(function (el) {
    el.addEventListener('click', function () { toggleDrawer(false); });
  });

  /* --------------------------------------------------------------- search */
  var search = $('[data-search]');
  var input = $('[data-search-input]');
  var resultsBox = $('[data-search-results]');
  var searchIndex = null;
  var searchLoading = null;
  var activeResult = -1;
  var currentResults = [];

  function escapeHtml(value) {
    return String(value).replace(/[&<>"]/g, function (ch) {
      return ch === '&' ? '&amp;' : ch === '<' ? '&lt;' : ch === '>' ? '&gt;' : '&quot;';
    });
  }
  function normalize(value) {
    return String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  function sectionFor(path) {
    if (!path) return 'Documentation';
    var map = {
      start: 'Start', guides: 'Guides', reference: 'Reference',
      developer: 'Developer', changelog: 'Changelog'
    };
    return map[String(path).split('/')[0]] || 'Documentation';
  }
  function loadIndex() {
    if (searchIndex) return Promise.resolve(searchIndex);
    if (searchLoading) return searchLoading;
    var url = body.getAttribute('data-search') || 'search/search_index.json';
    searchLoading = fetch(url, { credentials: 'same-origin' })
      .then(function (response) {
        if (!response.ok) throw new Error('search index ' + response.status);
        return response.json();
      })
      .then(function (data) {
        searchIndex = (data.docs || []).filter(function (entry) {
          return entry && entry.location !== undefined && entry.title;
        });
        return searchIndex;
      })
      .catch(function () { return []; });
    return searchLoading;
  }
  function recents() {
    try {
      return JSON.parse(store('jpp-recents') || '[]').slice(0, 5);
    } catch (e) { return []; }
  }
  function defaults() {
    var html = '';
    var recent = recents();
    if (recent.length) {
      html += '<p class="search__group">Recent searches</p>';
      recent.forEach(function (term) {
        html += '<button class="search__result" type="button" data-recent="' + escapeHtml(term) + '">' +
          '<span class="search__result-title">' + escapeHtml(term) + '</span></button>';
      });
    }
    html += '<p class="search__group">Suggested</p>';
    [
      ['Quick start', 'start/quick-start/'],
      ['Core concepts', 'start/concepts/'],
      ['All systems', 'guides/'],
      ['Commands', 'reference/commands/player/'],
      ['Placeholders', 'reference/placeholders/']
    ].forEach(function (item) {
      html += '<a class="search__result" href="' + new URL(item[1], SITE_ROOT).href + '">' +
        '<span class="search__result-title">' + item[0] + '</span>' +
        '<span class="search__result-path">' + sectionFor(item[1]) + '</span></a>';
    });
    return html;
  }
  function snippet(text, tokens) {
    var plain = String(text || '').replace(/\s+/g, ' ').trim();
    var lower = normalize(plain);
    var at = -1;
    for (var i = 0; i < tokens.length; i++) {
      at = lower.indexOf(tokens[i]);
      if (at !== -1) break;
    }
    var start = Math.max(0, at < 0 ? 0 : at - 70);
    var out = plain.slice(start, start + 190);
    if (start > 0) out = '…' + out;
    if (start + 190 < plain.length) out = out + '…';
    var safe = escapeHtml(out);
    tokens.forEach(function (token) {
      if (token.length < 3) return;
      var escaped = token.replace(/[.*+?^{}()|[\]\\]/g, '\\$&');
      safe = safe.replace(new RegExp('(' + escaped + ')', 'gi'), '<mark>$1</mark>');
    });
    return safe;
  }
  function scoreEntry(entry, tokens, phrase) {
    var title = normalize(entry.title);
    var text = normalize(entry.text);
    var location = normalize(entry.location);
    var score = 0;
    for (var i = 0; i < tokens.length; i++) {
      var token = tokens[i];
      if (title.indexOf(token) === 0) score += 14;
      else if (title.indexOf(token) !== -1) score += 9;
      if (location.indexOf(token) !== -1) score += 5;
      if (text.indexOf(token) !== -1) score += 3;
      else return -1;
    }
    if (phrase && title.indexOf(phrase) !== -1) score += 25;
    if (phrase && text.indexOf(phrase) !== -1) score += 12;
    return score;
  }
  function searchNow(query) {
    var tokens = normalize(query).split(/\s+/).filter(function (t) { return t.length > 0; });
    if (!tokens.length || !searchIndex) return [];
    var phrase = normalize(query).trim();
    var ranked = [];
    searchIndex.forEach(function (entry) {
      var score = scoreEntry(entry, tokens, phrase);
      if (score > 0) ranked.push({ entry: entry, score: score });
    });
    ranked.sort(function (a, b) { return b.score - a.score; });
    return ranked.slice(0, 14).map(function (item) { return item.entry; });
  }
  function setActive(index) {
    var items = $$('.search__result', resultsBox);
    if (!items.length) return;
    activeResult = (index + items.length) % items.length;
    items.forEach(function (el, i) {
      el.classList.toggle('is-active', i === activeResult);
      el.setAttribute('aria-selected', i === activeResult ? 'true' : 'false');
    });
    items[activeResult].scrollIntoView({ block: 'nearest' });
  }
  function renderResults(query) {
    if (!resultsBox) return;
    if (!query) {
      resultsBox.innerHTML = defaults();
      activeResult = -1;
      return;
    }
    if (!searchIndex) {
      resultsBox.innerHTML = '<p class="search__empty">Loading search index…</p>';
      return;
    }
    currentResults = searchNow(query);
    if (!currentResults.length) {
      resultsBox.innerHTML = '<p class="search__empty">No results for “' + escapeHtml(query) + '”. Try a command, a placeholder or a system name.</p>';
      activeResult = -1;
      return;
    }
    var html = '';
    currentResults.forEach(function (entry, i) {
      var href = new URL(entry.location || '', SITE_ROOT).href;
      html += '<a class="search__result' + (i === 0 ? ' is-active' : '') + '" href="' + href + '" role="option" aria-selected="' + (i === 0) + '">' +
        '<span class="search__result-title">' + escapeHtml(entry.title) + '</span>' +
        '<span class="search__result-path">' + escapeHtml(sectionFor(entry.location)) + ' · ' + escapeHtml(entry.location || '/') + '</span>' +
        '<span class="search__result-snippet">' + snippet(entry.text, normalize(query).split(/\s+/)) + '</span>' +
        '</a>';
    });
    resultsBox.innerHTML = html;
    activeResult = 0;
  }
  function remember(query) {
    var term = String(query || '').trim();
    if (term.length < 2) return;
    var list = recents().filter(function (item) { return item.toLowerCase() !== term.toLowerCase(); });
    list.unshift(term);
    store('jpp-recents', JSON.stringify(list.slice(0, 5)));
  }
  function openSearch() {
    if (!search) return;
    search.hidden = false;
    body.classList.add('is-locked');
    if (input) {
      input.value = '';
      input.focus();
    }
    loadIndex().then(function () { renderResults(''); });
  }
  function closeSearch() {
    if (!search) return;
    search.hidden = true;
    body.classList.remove('is-locked');
    if (input) input.blur();
  }
  function toggleSearch() {
    if (search && !search.hidden) closeSearch();
    else openSearch();
  }
  $$('[data-search-open]').forEach(function (el) {
    el.addEventListener('click', function (event) { event.preventDefault(); openSearch(); });
  });
  $$('[data-search-close]').forEach(function (el) {
    el.addEventListener('click', closeSearch);
  });
  if (input) {
    input.addEventListener('input', function () { renderResults(input.value); });
    input.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowDown') { event.preventDefault(); setActive(activeResult + 1); }
      else if (event.key === 'ArrowUp') { event.preventDefault(); setActive(activeResult - 1); }
      else if (event.key === 'Enter') {
        event.preventDefault();
        var items = $$('.search__result', resultsBox);
        if (items[activeResult]) {
          remember(input.value);
          window.location.href = items[activeResult].getAttribute('href');
        }
      }
    });
  }
  if (resultsBox) {
    resultsBox.addEventListener('click', function (event) {
      var recent = event.target.closest('[data-recent]');
      if (recent && input) {
        input.value = recent.getAttribute('data-recent');
        input.focus();
        renderResults(input.value);
      } else if (event.target.closest('.search__result') && input) {
        remember(input.value);
      }
    });
  }

  /* keyboard shortcuts */
  var mac = /Mac|iPhone|iPad/.test(navigator.platform || '');
  $$('[data-kbd-shortcut]').forEach(function (el) {
    el.innerHTML = mac ? '<span>⌘</span>K' : '<span class="kbd-ctrl">Ctrl</span> K';
  });
  doc.addEventListener('keydown', function (event) {
    var tag = (event.target.tagName || '').toUpperCase();
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(tag) || event.target.isContentEditable;
    if ((event.metaKey || event.ctrlKey) && String(event.key).toLowerCase() === 'k') {
      event.preventDefault();
      toggleSearch();
    } else if (event.key === '/' && !typing) {
      event.preventDefault();
      openSearch();
    } else if (event.key === 'Escape') {
      if (search && !search.hidden) closeSearch();
      else if (drawer && !drawer.hidden) toggleDrawer(false);
    }
  });

  /* ---------------------------------------------------------------- toc */
  var tocLinks = $$('.toc__link');
  var headings = tocLinks.map(function (link) {
    var id = decodeURIComponent((link.getAttribute('href') || '').replace(/^#/, ''));
    return { link: link, el: id ? doc.getElementById(id) : null };
  }).filter(function (item) { return item.el; });
  function spy() {
    if (!headings.length) return;
    var offset = (header ? header.offsetHeight : 0) + 40;
    var current = headings[0];
    for (var i = 0; i < headings.length; i++) {
      if (headings[i].el.getBoundingClientRect().top - offset <= 0) current = headings[i];
      else break;
    }
    headings.forEach(function (item) {
      item.link.classList.toggle('is-active', item === current);
    });
  }

  /* ------------------------------------------------------------ code copy */
  $$('.highlight').forEach(function (block) {
    var pre = block.querySelector('pre');
    if (!pre) return;
    var button = doc.createElement('button');
    button.type = 'button';
    button.className = 'copybtn';
    button.setAttribute('aria-label', 'Copy code');
    button.title = 'Copy code';
    button.innerHTML = '<span class="ico" data-i="copy"></span>';
    button.addEventListener('click', function () {
      var text = pre.textContent || '';
      function done() {
        button.classList.add('is-done');
        button.innerHTML = '<span class="ico" data-i="check"></span>';
        paintIcons(button);
        setTimeout(function () {
          button.classList.remove('is-done');
          button.innerHTML = '<span class="ico" data-i="copy"></span>';
          paintIcons(button);
        }, 1600);
      }
      function fallback() {
        var area = doc.createElement('textarea');
        area.value = text;
        area.style.position = 'fixed';
        area.style.opacity = '0';
        doc.body.appendChild(area);
        area.select();
        try { doc.execCommand('copy'); done(); } catch (e) { /* ignore */ }
        doc.body.removeChild(area);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(fallback);
      } else fallback();
    });
    block.appendChild(button);
  });

  /* ----------------------------------------------------------- table wrap */
  $$('.prose table').forEach(function (table) {
    if (table.parentElement && table.parentElement.classList.contains('tablewrap')) return;
    var wrap = doc.createElement('div');
    wrap.className = 'tablewrap';
    table.parentNode.insertBefore(wrap, table);
    wrap.appendChild(table);
  });

  /* ------------------------------------------------------------ filter bar */
  var filterInput = $('[data-filter-input]');
  if (filterInput) {
    var count = $('[data-filter-count]');
    var scope = $('#content') || doc;
    var rows = $$('table tbody tr', scope);
    filterInput.addEventListener('input', function () {
      var query = normalize(filterInput.value.trim());
      var visible = 0;
      rows.forEach(function (row) {
        var match = !query || normalize(row.textContent).indexOf(query) !== -1;
        row.classList.toggle('filter-hidden', !match);
        if (match) visible++;
      });
      $$('table', scope).forEach(function (table) {
        var tbody = table.querySelector('tbody');
        var any = tbody ? $$('tbody tr', table).some(function (row) { return !row.classList.contains('filter-hidden'); }) : true;
        table.classList.toggle('filter-hidden', !any);
        var wrap = table.closest('.tablewrap');
        if (wrap) wrap.classList.toggle('filter-hidden', !any);
      });
      if (count) count.textContent = query ? visible + ' / ' + rows.length : rows.length + ' entries';
    });
    if (count) count.textContent = rows.length + ' entries';
  }

  /* ---------------------------------------------------- home system filter */
  var chips = $$('[data-filter-cat]');
  if (chips.length) {
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var cat = chip.getAttribute('data-filter-cat');
        chips.forEach(function (other) {
          other.classList.toggle('is-active', other === chip);
          other.setAttribute('aria-pressed', other === chip ? 'true' : 'false');
        });
        $$('[data-cat]').forEach(function (card) {
          var cats = (card.getAttribute('data-cat') || '').split(/\s+/);
          card.hidden = cat !== 'all' && cats.indexOf(cat) === -1;
        });
      });
    });
  }

  /* ---------------------------------------------------------------- misc */
  var year = $('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
  paintIcons();
  onScroll();
  if (location.hash) {
    var target = doc.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) setTimeout(function () { target.scrollIntoView(); }, 60);
  }
  function idle() {
    if ('requestIdleCallback' in window) window.requestIdleCallback(function () { loadIndex(); });
    else setTimeout(loadIndex, 1600);
  }
  idle();
})();
