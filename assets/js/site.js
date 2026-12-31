/* ==========================================================================
   CVAS — site behavior
   --------------------------------------------------------------------------
   No framework, no build step, no dependencies. Each init checks whether its
   target exists, so this file is safe to load on every page.

   Content lives in assets/js/data.js — edit that, not this.

   Symposium page is three levels deep, driven by the URL hash so the
   browser's own Back button works and any level can be linked to:
     #                      all years        (a section per year)
     #y=2024                one year         (slideshow, speakers, facts)
     #y=2024&s=health-tech  one session      (its photos and slides)
   ========================================================================== */

(function () {
  'use strict';

  var DATA = window.CVAS_DATA;
  if (!DATA) { return; }

  /* --- helpers ---------------------------------------------------------- */

  function esc(v) {
    return String(v === undefined || v === null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* Escapes, then highlights [PLACEHOLDERS] so unfinished content shows. */
  function copy(v) {
    return esc(v).replace(/\[([^\]]+)\]/g, function (_m, inner) {
      return '<span class="todo">[' + inner + ']</span>';
    });
  }

  function isPlaceholder(v) { return !v || /^\s*\[/.test(v); }

  /* Every link that leaves the site opens in a new tab, so the visitor
     never loses their place. Internal navigation stays in the tab and is
     served by the back links instead. */
  function out(href, label, cls) {
    if (isPlaceholder(href)) { return copy(href || '[ADD LINK]'); }
    if (!/^https?:/.test(href)) { return '<a href="' + esc(href) + '"' + (cls ? ' class="' + cls + '"' : '') + '>' + esc(label) + '</a>'; }
    return '<a href="' + esc(href) + '" target="_blank" rel="noopener noreferrer"' +
      (cls ? ' class="' + cls + '"' : '') + '>' + esc(label) +
      '<span class="ext" aria-hidden="true">↗</span>' +
      '<span class="vh"> (opens in a new tab)</span></a>';
  }

  /* An id with a slash already names its folder, such as '2025/keynote'. */
  function photo(id, kind, year) {
    if (id.indexOf('/') > 0) { return 'assets/photos/' + id + '.jpg'; }
    return 'assets/photos/' + (year || '2024') + '/' + (kind || 'full') + '/' + id + '.jpg';
  }

  /* A talk's slides on a page of their own, or the full deck once `deck.full` is set. */
  function slidesHref(s) {
    if (!s || !s.deck || s.deck.word === 'page') { return ''; }
    return s.deck.full || 'slides/' + s.deck.folder.replace('/', '-') + '.html';
  }

  function slidesLink(s, label, cls) {
    var href = slidesHref(s);
    return href ? '<a class="' + cls + '" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + esc(label) +
      '<span class="ext" aria-hidden="true">↗</span><span class="vh"> (opens in a new tab)</span></a>' : '';
  }

  /* A session whose speech, or an essay about it, can be read on the site. */
  function articleLink(s, cls) {
    return s.article ? '<a class="' + cls + '" href="article.html#' + esc(s.article) + '">' + esc(s.articleLabel || 'Read the article') + ' →</a>' : '';
  }

  /* The session that a link such as symposium.html#y=2025&s=nyc-issues points at. */
  function sessionAt(href) {
    var m = /#y=(\d{4})&s=([\w-]+)$/.exec(href || ''), hit = null;
    (DATA.years || []).forEach(function (y) {
      if (m && y.year === m[1]) { y.sessions.forEach(function (s) { if (s.id === m[2]) { hit = s; } }); }
    });
    return hit;
  }

  /* --- RSVP links ------------------------------------------------------- */

  function initRsvp() {
    var t = document.querySelectorAll('[data-rsvp]');
    for (var i = 0; i < t.length; i++) {
      t[i].setAttribute('href', DATA.rsvpUrl);
      t[i].setAttribute('target', '_blank');
      t[i].setAttribute('rel', 'noopener noreferrer');
    }
  }

  /* --- small screens: the menu button opens and closes the links -------- */

  function initMenu() {
    var btn = document.querySelector('.menubtn');
    if (!btn) { return; }
    var nav = btn.parentNode, menu = document.getElementById('menu');

    function set(open) {
      nav.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    }
    btn.addEventListener('click', function () { set(!nav.classList.contains('is-open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) { set(false); } });
    document.addEventListener('click', function (e) { if (!nav.contains(e.target)) { set(false); } });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { set(false); btn.focus(); }
    });
    nav.addEventListener('focusout', function (e) {
      if (e.relatedTarget && !nav.contains(e.relatedTarget)) { set(false); }
    });
  }

  /* --- external links written straight into the HTML -------------------- */

  function initOutboundLinks() {
    var links = document.querySelectorAll('main a[href^="http"]');
    for (var i = 0; i < links.length; i++) {
      links[i].setAttribute('target', '_blank');
      links[i].setAttribute('rel', 'noopener noreferrer');
    }
  }

  /* --- Header photos --------------------------------------------------- */

  /* Sizes the two corner photos from where the text really is. Each photo and its
     ring is a quarter ellipse; it grows until it is GAP away from the nearest line
     of text or button. When that leaves too little room, the photos go above and
     below the text instead. On a band--tops header both photos are in the top corners. */
  function fitCorners() {
    var band = document.querySelector('.band--photos');
    if (!band) { return; }
    var RATIO = 2 / 3, RING = 1.08, GAP = 24;
    var flip = band.classList.contains('band--flip'), tops = band.classList.contains('band--tops');
    band.classList.remove('is-stacked');
    ['--a', '--b'].forEach(function (v) { band.style.removeProperty(v); });

    function rects(sel) {
      var out = [];
      [].forEach.call(band.querySelectorAll(sel), function (el) {
        var r = document.createRange();
        if (/^(BUTTON|A)$/.test(el.tagName)) { out.push(el.getBoundingClientRect()); return; }
        r.selectNodeContents(el);
        out = out.concat([].slice.call(r.getClientRects()));
      });
      return out;
    }
    function widest(list, right, bottom) {
      var b = band.getBoundingClientRect();
      return list.reduce(function (w, r) {
        var dx = Math.max(0, right ? b.right - r.right : r.left - b.left);
        var dy = Math.max(0, bottom ? b.bottom - r.bottom : r.top - b.top);
        return Math.min(w, (Math.sqrt(dx * dx + dy * dy / (RATIO * RATIO)) - GAP / RATIO) / RING);
      }, Infinity);
    }

    var W = band.clientWidth, most = Math.min(W * 0.44, 680);
    var all = rects('h1, .label, .yname, .lede, .jump, .back, .scrollcue');
    var box = document.getElementById('filters');
    if (tops && box) { all.push(box.getBoundingClientRect()); }
    var a = Math.min(most, widest(all, flip, false)), b = Math.min(most, widest(all, !flip, !tops));
    a = Math.min(a, b * 1.25);
    b = Math.min(b, a * 1.25);
    if (tops) { a = b = Math.min(a, b); }
    if (Math.min(a, b) < 250) {
      band.classList.add('is-stacked');
      a = Math.min(W * 0.6, 340, widest(rects('.back'), flip, false));
      b = Math.min(W * 0.6, 340);
      if (tops) { a = b = Math.min(W * 0.45, 340); }
    }
    band.style.setProperty('--a', Math.floor(a) + 'px');
    band.style.setProperty('--b', Math.floor(b) + 'px');
  }

  function initHeaderPhotos() {
    window.addEventListener('resize', fitCorners);
    window.addEventListener('load', fitCorners);
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(fitCorners); }
    fitCorners();
  }

  /* --- Symposium: years → sessions → slideshow -------------------------- */

  function initSymposium() {
    var host = document.getElementById('symposium');
    if (!host) { return; }

    /* newest first, whatever order data.js has them in */
    var years = (DATA.years || []).slice().sort(function (a, b) { return b.year - a.year; });

    function readHash() {
      var h = window.location.hash.replace(/^#/, '');
      var y = (h.match(/y=(\d{4})/) || [])[1] || null;
      var s = (h.match(/s=([A-Za-z0-9_-]+)/) || [])[1] || null;
      return { year: y, session: s };
    }

    function findYear(v) {
      for (var i = 0; i < years.length; i++) { if (years[i].year === v) { return years[i]; } }
      return null;
    }

    function findSession(y, id) {
      var list = (y && y.sessions) || [];
      for (var i = 0; i < list.length; i++) { if (list[i].id === id) { return list[i]; } }
      return null;
    }

    function band(inner) {
      return '<section class="band"><div class="wrap">' + inner + '</div></section>';
    }

    /* Year and session pages: title on the left, the facts on the right. */
    function factBand(crumbs, inner, facts) {
      return '<section class="band band--inner"><div class="wrap">' + crumbs +
        '<div class="split"><div>' + inner + '</div><dl class="bandfacts' + (facts.length > 3 ? ' bandfacts--two' : '') + '">' +
        facts.map(function (f) {
          return '<div><dt>' + esc(f[0]) + '</dt><dd>' + copy(f[1]) + '</dd></div>';
        }).join('') + '</dl></div></div></section>';
    }

    /* A centered, full-screen header. Each button glides to a section of the page.
       `corners` is optional: two photos from assets/photos/header/. They go top left
       and bottom right, or top right and bottom left when there is a back button.
       fitCorners() sizes them so that they never reach the text. */
    function centerBand(crumbs, inner, jumps, first, corners) {
      return '<section class="band band--full band--center' + (corners ? ' band--photos' + (crumbs ? ' band--flip' : '') : '') + '">' +
        (corners || []).map(function (id) { return '<img class="corner" src="assets/photos/header/' + esc(id) + '.jpg" alt="">'; }).join('') +
        '<div class="wrap">' + crumbs + inner +
        '<nav class="jumps" aria-label="On this page">' + jumps.map(function (j) {
          return '<button type="button" class="jump" data-jump="' + j[0] + '">' + esc(j[1]) + '</button>';
        }).join('') + '</nav></div>' +
        '<button type="button" class="scrollcue" data-jump="' + first + '">Scroll<i aria-hidden="true"></i></button></section>';
    }

    var ORDINALS = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth'];

    /* ---- level 1: a section of photos for each year ---- */
    function viewYears() {
      return centerBand('',
        '<h1>The Symposium</h1><p class="lede">Choose a year to see the photos, the speakers and their slides.</p>',
        years.map(function (y) { return ['year-' + y.year, y.year]; }), 'year-' + years[0].year, ['2025-keynote', '2024-auditorium']) +
        years.map(yearSection).join('');
    }

    /* A year with no photos can show a page from its slides folder instead. */
    function yearSection(y, i) {
      var href = '#y=' + esc(y.year);
      var more = (y.more || []).map(function (p) { return '<img src="' + photo(p, 'full', '2024') + '" alt="">'; }).join('');
      return '<section class="yearsec" id="year-' + esc(y.year) + '"><div class="wrap">' +
        '<a class="shots' + (more ? ' shots--many' : '') + '" href="' + href + '" tabindex="-1" aria-hidden="true">' +
          (y.cover
            ? '<img src="' + photo(y.cover, 'full', '2024') + '" alt="">' + more
            : y.coverPage
            ? '<img class="page" src="assets/slides/' + y.coverPage + '.jpg" alt=""><span class="cap">' + esc(y.coverNote) + '</span>'
            : '<span class="nocover">No photographs yet</span>') + '</a>' +
        '<div class="yeartext"><p class="label">' + esc(ORDINALS[years.length - 1 - i] || '') + ' year</p>' +
          '<h2 tabindex="-1">' + esc(y.year) + '</h2>' +
          '<p class="yname">' + esc(y.name) + '</p>' +
          '<dl>' + (y.when || []).concat(y.facts || []).map(function (f) {
            return '<dt>' + esc(f[0]) + '</dt><dd>' + copy(f[1]) + '</dd>';
          }).join('') + '</dl>' +
          '<a class="btn" href="' + href + '">Step inside ' + esc(y.year) + ' →</a></div>' +
      '</div></section>';
    }

    /* ---- photos and slides ----
       Everything a session has to show, photos first, then the speaker's slides. */
    function media(y, s) {
      var list = (s.photos || []).map(function (p, n) {
        return { src: photo(p, 'full', '2024'), label: 'Photo ' + (n + 1) + ' of ' + s.photos.length };
      });
      var d = s.deck;
      for (var n = 1; d && n <= d.pages; n++) {
        list.push({ src: 'assets/slides/' + d.folder + '/' + (n < 10 ? '0' : '') + n + '.jpg', label: (d.word === 'page' ? 'Page ' : 'Slide ') + n + ' of ' + d.pages });
      }
      return list;
    }

    function plural(n, word) { return n ? n + ' ' + word + (n === 1 ? '' : 's') : ''; }

    function mediaNote(s) {
      return [plural((s.photos || []).length, 'photo'), plural(s.deck ? s.deck.pages : 0, (s.deck && s.deck.word) || 'slide')]
        .filter(Boolean).join(', ') || 'Slides not added yet';
    }

    /* The year's slideshow: sessions on the left, photos and slides on the right.
       A session with nothing to show yet gets a card that says so. */
    function wireLook(y) {
      var sec = document.getElementById('look'), list = [], at = 0, startX = null;
      y.sessions.forEach(function (s, i) {
        var m = media(y, s);
        m.forEach(function (x) { list.push({ s: s, i: i, m: x }); });
        if (!m.length) { list.push({ s: s, i: i }); }
      });

      sec.innerHTML = '<div class="wrap"><h2 class="sect sect--first" tabindex="-1">Step inside the day</h2>' +
        '<p class="hint">Pick a session, then use the arrows to go through it.</p>' +
        '<div class="viewer"><div class="slist">' + y.sessions.map(function (s, i) {
          return '<button type="button" data-s="' + i + '"><span class="kind">' + kindLabel(s) + '</span><b>' + copy(s.title) + '</b>' +
            '<small>' + copy(s.speaker) + '<br>' + mediaNote(s) + '</small></button>';
        }).join('') + '</div>' +
        '<div class="show"><div class="pane"><div class="pane__in"></div>' +
        '<button type="button" class="arr p" aria-label="Previous">←</button>' +
        '<button type="button" class="arr n" aria-label="Next">→</button></div>' +
        '<div class="bar"><div aria-live="polite"><p class="ti"></p><p class="c"></p></div>' +
        '<div class="bar__links"><span class="slot"></span><a class="btn about">About this session</a></div></div></div></div></div>';

      var box = sec.querySelector('.show'), pane = box.querySelector('.pane');

      function go(i) {
        at = (i + list.length) % list.length;
        var d = list[at], s = d.s;
        box.querySelector('.pane__in').innerHTML = d.m
          ? '<img class="fade" src="' + d.m.src + '" alt="' + esc(d.m.label + ', ' + s.title) + '">'
          : '<div class="words fade"><p class="kk">' + kindLabel(s) + '</p><p class="t">' + copy(s.title) + '</p>' +
            '<p><strong>' + copy(s.speaker) + '</strong></p>' + (s.summary ? '<p class="sum">' + copy(s.summary) + '</p>' : '') +
            '<p class="none">The slides for this session haven’t been added yet.</p></div>';
        box.querySelector('.ti').innerHTML = '<strong>' + copy(s.title) + '</strong>';
        box.querySelector('.c').innerHTML = copy(s.speaker) + (d.m ? ' · ' + d.m.label : '');
        box.querySelector('.slot').innerHTML = articleLink(s, 'btn') || slidesLink(s, 'View slides', 'btn');
        box.querySelector('.about').setAttribute('href', '#y=' + y.year + '&s=' + s.id);
        sec.querySelectorAll('.slist button').forEach(function (b, k) { b.setAttribute('aria-current', k === d.i); });
        var next = list[(at + 1) % list.length].m;
        if (next) { new Image().src = next.src; }
      }

      box.querySelector('.p').addEventListener('click', function () { go(at - 1); });
      box.querySelector('.n').addEventListener('click', function () { go(at + 1); });
      box.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') { go(at - 1); }
        if (e.key === 'ArrowRight') { go(at + 1); }
      });
      /* one finger swipes; two fingers are left alone so slides can be zoomed */
      pane.addEventListener('touchstart', function (e) { startX = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
      pane.addEventListener('touchend', function (e) {
        if (startX === null) { return; }
        var dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 45) { go(at + (dx < 0 ? 1 : -1)); }
      });
      sec.querySelector('.slist').addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (!b) { return; }
        for (var k = 0; k < list.length; k++) { if (list[k].i === Number(b.dataset.s)) { go(k); break; } }
      });
      go(0);
    }

    function kindLabel(s) {
      return esc(s.kind).replace(/^Breakout room (\w+)$/, 'Breakout, room $1');
    }

    /* Partners from that year, then any session speaker who has no partner entry. */
    function speakerCards(y) {
      var people = (DATA.partners || []).filter(function (p) { return (p.years || []).indexOf(y.year) >= 0; })
        .sort(function (a, b) { return a.sort.localeCompare(b.sort); });
      var extra = (y.sessions || []).filter(function (s) {
        return s.kind !== 'Program' && !isPlaceholder(s.speaker) && s.speaker !== 'Community speakers' &&
          !people.some(function (p) { return s.speaker.indexOf(p.sort) >= 0; });
      });
      return extra.map(function (s) {
        return '<article class="card"><p class="label">' + kindLabel(s) + '</p><h3>' + esc(s.speaker) + '</h3><p>' + copy(s.bio || s.title + '. [ADD BIO]') + '</p>' + articleLink(s, 'more') + '</article>';
      }).concat(people.map(function (p) {
        return '<article class="card"><p class="label">' + esc(p.field) + '</p><h3>' + esc(p.name) + '</h3><p>' + copy(p.bio) + '</p><a class="more" href="profile.html#' + partnerId(p) + '">Profile and contact →</a></article>';
      })).join('');
    }

    /* The old name, the new name and room around both, then what else changed. */
    function changeSection(y) {
      var c = y.change;
      if (!c) { return ''; }
      return '<section class="changed" id="changed"><div class="wrap"><h2 class="changed__h" tabindex="-1">What changed in ' + esc(y.year) + '</h2>' +
        '<div class="names"><p class="was"><small>' + esc(c.fromYears) + '</small>' + esc(c.from) + '</p>' +
          '<i class="names__line" aria-hidden="true"></i>' +
          '<p class="now"><small>' + esc(c.toYears) + '</small>' + esc(c.to) + '</p></div>' +
        (c.article ? '<p class="changed__go"><a class="btn" href="article.html#' + esc(c.article) + '">Read the story behind the name →</a></p>' : '') +
        '</div></section>' +
        '<section class="section section--quiet also"><div class="wrap"><h2 class="sect sect--first">Also new that year</h2><div class="grid grid--3">' +
        c.also.map(function (a) { return '<div class="also__one"><h3>' + esc(a[0]) + '</h3><p>' + copy(a[1]) + '</p></div>'; }).join('') + '</div></div></section>';
    }

    /* The lived experiences panel: a photo, a short bio, the rest on request, and a logo. */
    function panelCards(y) {
      if (!y.panel) { return ''; }
      return '<h3 class="group">Lived experiences panel</h3><div class="panelists">' + y.panel.map(function (p) {
        return '<article class="card person"><div class="person__top">' + (p.photo ? '<img src="' + esc(p.photo) + '" alt="">' : '<span class="person__pic"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="4"/><path d="M4.500 21c.8-4.300 3.800-6.500 7.500-6.500s6.700 2.200 7.500 6.500"/></svg><span class="vh">Photo to come</span></span>') +
          '<div><h4>' + copy(p.name) + '</h4><p>' + copy(p.role) + '</p></div></div>' +
          '<p>' + copy(p.bio) + '</p>' + (p.more ? '<details><summary>Read the full bio</summary><p>' + copy(p.more) + '</p></details>' : '') +
          '<div class="person__logo">' + (p.logo ? '<img src="' + esc(p.logo) + '" alt="' + esc(p.role) + '">' : copy('[ORGANIZATION LOGO]')) + '</div></article>';
      }).join('') + '</div><h3 class="group">Keynote and breakout speakers</h3>';
    }

    /* ---- level 2: one year: its slideshow, its speakers, the facts ---- */
    function viewYear(y) {
      return centerBand('<p class="crumb"><a href="#" class="back">← All years</a></p>',
        '<h1>' + esc(y.year) + '</h1><p class="yname">' + esc(y.name) + '</p><p class="lede">' + copy(y.blurb) + '</p>',
        (y.change ? [['changed', 'What changed']] : []).concat([['look', 'Step inside the day'], ['speakers', 'Speakers'], ['glance', 'At a glance']]), y.change ? 'changed' : 'look', y.corners) +
        changeSection(y) +
        '<section id="look" aria-label="Slideshow"></section>' +
        '<section class="section" id="speakers"><div class="wrap"><h2 class="sect sect--first" tabindex="-1">Speakers</h2>' +
          panelCards(y) + '<div class="grid grid--2 people">' + speakerCards(y) + '</div>' +
          '<p class="crumb crumb--foot"><a class="back" href="partners.html">See every community partner →</a></p></div></section>' +
        '<section class="section section--quiet" id="glance"><div class="wrap"><h2 class="sect sect--first" tabindex="-1">At a glance</h2>' +
          '<dl class="facts">' + (y.when || []).concat(y.facts || []).map(function (f) {
            return '<div><dt>' + esc(f[0]) + '</dt><dd>' + copy(f[1]) + '</dd></div>';
          }).join('') + '</dl>' +
          '<p class="crumb crumb--foot"><a href="#" class="back">← All years</a></p></div></section>';
    }

    /* ---- level 3: one session, slideshow ---- */
    function viewSession(y, s) {
      var shots = media(y, s);
      var stage = shots.length
        ? '<div class="stage"><img id="slideImg" alt=""></div>' +
          '<div class="ctr">' +
          '  <button type="button" class="btn-sm" id="slidePrev">← Previous</button>' +
          '  <p class="count" id="slideCount" aria-live="polite"></p>' +
          '  <button type="button" class="btn-sm" id="slideNext">Next →</button>' +
          '</div>'
        : '<div class="stage stage--empty"><p>The slides for this session haven’t been added yet.</p></div>';

      return factBand([
        '<p class="crumb">',
        '  <a href="#" class="back">← All years</a>',
        '  <a href="#y=' + esc(y.year) + '" class="back">← Back to ' + esc(y.year) + '</a>',
        '</p>'
      ].join(''), [
        '<p class="label">' + esc(y.year) + '</p>',
        '<h1 class="sessionh">' + copy(s.title) + '</h1>',
        s.summary ? '<p class="lede">' + copy(s.summary) + '</p>' : '',
        s.article ? '<p class="viewall">' + articleLink(s, 'btn') + '</p>' : '',
        slidesHref(s) ? '<p class="viewall">' + slidesLink(s, 'View slides', 'btn') + '</p>' : ''
      ].join(''), s.kind === 'Program' ? [['Date', s.speaker]] : [['Session', s.kind], ['Speaker', s.speaker], ['Room', s.room]]) +
      '<section class="section"><div class="wrap">' +
        '<div class="slideshow">' + stage + '</div>' +
        '<p class="crumb crumb--foot"><a href="#y=' + esc(y.year) + '" class="back">← Back to the ' + esc(y.year) + ' program</a></p>' +
      '</div></section>';
    }

    function wireSlideshow(y, s) {
      var shots = media(y, s);
      if (!shots.length) { return; }
      var img = document.getElementById('slideImg'),
          count = document.getElementById('slideCount'), i = 0;
      function paint() {
        img.src = shots[i].src;
        img.alt = shots[i].label + ', ' + s.title;
        count.textContent = shots[i].label;
      }
      document.getElementById('slidePrev').addEventListener('click', function () {
        i = (i - 1 + shots.length) % shots.length; paint();
      });
      document.getElementById('slideNext').addEventListener('click', function () {
        i = (i + 1) % shots.length; paint();
      });
      paint();
    }

    function render() {
      var at = readHash(), y = at.year && findYear(at.year);
      if (!y) { host.innerHTML = viewYears(); }
      else {
        var s = at.session && findSession(y, at.session);
        if (s) { host.innerHTML = viewSession(y, s); wireSlideshow(y, s); }
        else { host.innerHTML = viewYear(y); wireLook(y); }
      }
      fitCorners();
      host.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    /* The hash picks the year on this page, so these buttons scroll without changing it. */
    host.addEventListener('click', function (e) {
      var b = e.target.closest('[data-jump]');
      if (!b) { return; }
      var to = document.getElementById(b.dataset.jump);
      to.scrollIntoView();
      to.querySelector('h2').focus({ preventScroll: true });
    });

    window.addEventListener('hashchange', render);
    render();
  }

  /* --- Partner directory: dropdown filters ------------------------------ */

  function initPartners() {
    var list = document.getElementById('partner-list');
    if (!list) { return; }

    var fieldSel = document.getElementById('f-field'),
        yearSel = document.getElementById('f-year'),
        sortSel = document.getElementById('f-sort'),
        search = document.getElementById('f-search'),
        count = document.getElementById('partner-count'),
        reset = document.getElementById('f-reset');

    var people = DATA.partners || [];

    /* What the search looks through: name, field, years, description and talk titles.
       Accents and capitals don't matter, and [notes still to fill in] are left out. */
    function plain(v) { return String(v).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\u2018\u2019]/g, "'").toLowerCase(); }
    var texts = people.map(function (p) {
      return plain([p.name, p.org, p.field, (p.years || []).join(' '), p.bio].concat((p.links || []).map(function (l) {
        var s = sessionAt(l.href);
        return l.label.replace(/^Slides: /, '') + ' ' + (s ? s.title : '');
      })).join(' ').replace(/\[[^\]]*\]/g, ' '));
    });
    var fields = [], years = [];
    people.forEach(function (p) {
      if (fields.indexOf(p.field) < 0) { fields.push(p.field); }
      (p.years || []).forEach(function (y) { if (years.indexOf(y) < 0) { years.push(y); } });
    });
    fields.sort(); years.sort().reverse();

    function fill(sel, items, allLabel) {
      sel.innerHTML = '<option value="">' + allLabel + '</option>' +
        items.map(function (i) { return '<option value="' + esc(i) + '">' + esc(i) + '</option>'; }).join('');
    }
    fill(fieldSel, fields, 'All fields');
    fill(yearSel, years, 'All years');

    function render() {
      var f = fieldSel.value, y = yearSel.value, s = sortSel.value;
      var words = plain(search.value).split(/\s+/).filter(Boolean);
      var shown = people.filter(function (p, i) {
        return (!f || p.field === f) && (!y || (p.years || []).indexOf(y) >= 0) &&
          words.every(function (w) { return texts[i].indexOf(w) >= 0; });
      });

      shown.sort(function (a, b) {
        if (s === 'z-a') { return (b.sort || b.name).localeCompare(a.sort || a.name); }
        if (s === 'year') {
          var ay = (a.years || []).slice(-1)[0] || '', by = (b.years || []).slice(-1)[0] || '';
          if (ay !== by) { return by.localeCompare(ay); }
        }
        if (s === 'field') {
          if (a.field !== b.field) { return a.field.localeCompare(b.field); }
        }
        return (a.sort || a.name).localeCompare(b.sort || b.name);
      });

      count.textContent = shown.length === people.length
        ? 'Showing all ' + people.length + ' partners'
        : 'Showing ' + shown.length + ' of ' + people.length + ' partners';
      reset.hidden = !(f || y || words.length);

      list.innerHTML = shown.length ? shown.map(partnerCard).join('') : '<p class="lede">' + (words.length ? 'No partners found for “' + esc(search.value.trim()) + '”' + (f || y ? ' with these filters' : '') + '. Try a shorter word' + (f || y ? ', or clear the filters' : '') + '.' : 'No partners match that combination yet.') + '</p>';
    }

    /* A photo (initials until there is one), the short version, and a link to the full profile. */
    function partnerCard(p) {
      return '<a class="rcard pcard" href="profile.html#' + partnerId(p) + '"><span class="pcard__top">' + portrait(p, 'pcard__pic') + '</span><span class="rcard__txt">' +
        '<strong>' + esc(p.name) + '</strong><span class="pcard__org">' + copy(p.org) + '</span>' +
        '<span class="rcard__field">' + esc(p.field) + ' · ' + (p.years || []).slice().sort().reverse().map(esc).join(', ') + '</span>' +
        '<span class="pcard__bio">' + copy(p.bio) + '</span><span class="rcard__go">Profile and contact →</span></span></a>';
    }

    [fieldSel, yearSel, sortSel].forEach(function (sel) {
      sel.addEventListener('change', render);
    });
    search.addEventListener('input', render);
    reset.addEventListener('click', function () {
      fieldSel.value = ''; yearSel.value = ''; search.value = ''; render(); search.focus({ preventScroll: true });
    });

    render();
  }

  /* --- Resources -------------------------------------------------------- */

  function initResources() {
    var hostEl = document.getElementById('resource-groups');
    if (!hostEl) { return; }
    function topicId(g) { return 'topic-' + g.topic.toLowerCase().replace(/[^a-z0-9]+/g, '-'); }
    var jumpEl = document.getElementById('topic-jumps');
    if (jumpEl) {
      jumpEl.innerHTML = (DATA.resources || []).map(function (g) {
        return '<a href="#' + topicId(g) + '"><span>' + esc(g.topic) + '</span><span aria-hidden="true">↓</span></a>';
      }).join('');
    }
    /* One card: a picture of the first slide, then the title and speaker. */
    function card(i) {
      var s = sessionAt(i.href), deck = s && s.deck, slides = slidesHref(s);
      var href = slides || i.href, held = isPlaceholder(href), ext = !!slides || /^https?:/.test(href);
      var pic = deck ? '<img src="assets/slides/' + esc(deck.folder) + '/01.jpg" alt="" loading="lazy">' :
        '<span class="rcard__doc"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M7.5 14h2M11 14h2M14.5 14h2M7.5 17.5h2M11 17.5h2"/></svg>' + esc(i.label || '') + '</span>';
      return (held ? '<div' : '<a href="' + esc(href) + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : '')) + ' class="rcard">' +
        '<span class="rcard__pic">' + pic + '</span>' +
        '<span class="rcard__txt"><strong>' + esc(i.title) + '</strong><span class="rcard__meta">' + esc(i.meta) + '</span>' +
        (held ? copy(i.href) : '<span class="rcard__go">' + (slides ? 'View slides' : 'Open') + '<span class="ext" aria-hidden="true">↗</span>' + (ext ? '<span class="vh"> (opens in a new tab)</span>' : '') + '</span>') +
        '</span>' + (held ? '</div>' : '</a>');
    }

    hostEl.innerHTML = (DATA.resources || []).map(function (g) {
      return '<section class="topic" id="' + topicId(g) + '"><h2>' + esc(g.topic) + '</h2><div class="rcards">' +
        (g.items || []).map(card).join('') + '</div></section>';
    }).join('');
  }

  /* --- Op-eds, speeches and reflections --------------------------------- */

  function byline(a) { return 'By ' + copy(a.author); }

  function initVoices() {
    var V = DATA.voices, host = document.getElementById('voices');
    [].forEach.call(document.querySelectorAll('[data-voices]'), function (e) { e.textContent = V.name; });
    if (!host) { return; }
    var a = V.articles[0];
    host.innerHTML = '<a class="lead" href="article.html#' + esc(a.id) + '"><img src="' + esc(a.image) + '" alt="">' +
      '<span class="lead__txt"><span class="kicker">' + esc(a.kind) + '</span><strong>' + copy(a.title) + '</strong><span>' + copy(a.summary) + '</span>' +
      '<span class="by">' + byline(a) + '</span><span class="btn">Read it →</span></span></a>' +
      '<div class="rcards">' + V.articles.slice(1).map(function (b) {
        return '<a class="rcard vcard" href="article.html#' + esc(b.id) + '"><span class="rcard__pic"><img src="' + esc(b.image) + '" alt=""></span>' +
          '<span class="rcard__txt"><span class="kicker">' + esc(b.kind) + '</span><strong>' + copy(b.title) + '</strong><span class="rcard__meta">' + copy(b.summary) + '</span>' +
          '<span class="by">' + byline(b) + '</span><span class="rcard__go">Read it →</span></span></a>';
      }).join('') +
      '<a class="rcard vcard vcard--ask" href="contact.html#writing"><span class="rcard__txt"><strong>Yours could be next</strong><span class="rcard__meta">Op-eds, reflections and responses are welcome from anyone who has been part of the symposium.</span><span class="rcard__go">Send us your writing →</span></span></a></div>';
    document.getElementById('quotes').innerHTML = V.quotes.map(function (q) {
      return '<figure class="quote"><blockquote>' + copy(q.text) + '</blockquote><figcaption><b>' + copy(q.who) + '</b>' + copy(q.role) + '</figcaption></figure>';
    }).join('');
  }

  /* One article, laid out like a newspaper piece. Without `body` it shows sample text. */
  function initArticle() {
    var host = document.getElementById('article');
    if (!host) { return; }
    var LOREM = ['Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
      '> [A LINE FROM THE PIECE THAT STANDS OUT]',
      'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
      'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.',
      'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.'];
    function figure(src, cap, cls) {
      return src ? '<figure class="' + cls + '"><img src="' + esc(src) + '" alt=""><figcaption>' + copy(cap || '') + '</figcaption></figure>' : '';
    }
    function draw(first) {
      var list = DATA.voices.articles, id = window.location.hash.slice(1);
      var a = list.filter(function (x) { return x.id === id; })[0] || list[0];
      var body = a.body || LOREM, mid = Math.ceil(body.length / 2);
      host.innerHTML = '<header class="art__head"><p class="crumb"><a class="back" href="voices.html">← <span data-voices>' + esc(DATA.voices.name) + '</span></a></p>' +
        '<p class="kicker">' + esc(a.kind) + '</p><h1 tabindex="-1">' + copy(a.title) + '</h1><p class="art__sum">' + copy(a.summary) + '</p>' +
        '<p class="art__by"><b>' + byline(a) + '</b>' + copy(a.role) + '<br>' + copy(a.date) + '</p></header>' +
        figure(a.image, a.caption, 'art__hero') +
        '<div class="art__body">' + (a.body ? '' : '<p class="sample"><span class="todo">Sample text, to show the layout</span></p>') + body.map(function (p, i) {
          return (i === mid ? figure(a.image2, a.caption2, 'art__fig') : '') +
            (p.charAt(0) === '>' ? '<blockquote>' + copy(p.slice(1).trim()) + '</blockquote>' : '<p' + (i ? '' : ' class="first"') + '>' + copy(p) + '</p>');
        }).join('') + '<p class="art__about">' + copy(a.about) + '</p><p><a class="btn" href="' + esc(a.more[0]) + '">' + esc(a.more[1]) + ' →</a></p></div>' +
        '<aside class="art__next"><h2>Keep reading</h2><div class="rcards">' + list.filter(function (x) { return x !== a; }).map(function (b) {
          return '<a class="rcard vcard" href="#' + esc(b.id) + '"><span class="rcard__pic"><img src="' + esc(b.image) + '" alt=""></span><span class="rcard__txt"><span class="kicker">' + esc(b.kind) + '</span><strong>' + copy(b.title) + '</strong><span class="by">' + byline(b) + '</span></span></a>';
        }).join('') + '</div></aside>';
      document.title = a.title.replace(/[\[\]]/g, '') + ' — CVAS';
      if (!first) { window.scrollTo({ top: 0, behavior: 'instant' }); host.querySelector('h1').focus({ preventScroll: true }); }
    }
    window.addEventListener('hashchange', function () { draw(false); });
    draw(true);
  }

  /* --- Contact form ------------------------------------------------------
     `contactUrl` in data.js is the address of the form service that receives it.
     Until there is one, nothing is sent, and the page says so. */
  function initContact() {
    var form = document.getElementById('contact-form');
    if (!form) { return; }
    var about = document.getElementById('c-about');
    function pick(id) { if ([].some.call(about.options, function (o) { return o.value === id; })) { about.value = id; } }
    pick(window.location.hash.slice(1));
    window.addEventListener('hashchange', function () { pick(window.location.hash.slice(1)); });
    [].forEach.call(document.querySelectorAll('[data-about]'), function (b) {
      b.addEventListener('click', function () { pick(b.dataset.about); document.getElementById('contact-form').scrollIntoView({ block: 'center' }); document.getElementById('c-first').focus({ preventScroll: true }); });
    });
    form.addEventListener('submit', function (e) {
      if (DATA.contactUrl) { form.action = DATA.contactUrl; return; }
      e.preventDefault();
      var done = document.getElementById('contact-done');
      form.hidden = true; done.hidden = false; done.focus();
    });
    document.getElementById('contact-again').addEventListener('click', function () {
      form.reset(); form.hidden = false; document.getElementById('contact-done').hidden = true; document.getElementById('c-first').focus();
    });
  }

  /* --- Partner organizations: a row of logos that drifts by ------------- */
  function initOrgs() {
    [].forEach.call(document.querySelectorAll('[data-orgs]'), function (host) {
      var row = DATA.organizations.map(function (o) {
        return '<li>' + (o.logo ? '<img src="' + esc(o.logo) + '" alt="' + esc(o.name) + '">' : esc(o.name)) + '</li>';
      }).join('');
      host.innerHTML = '<div class="orgs__win"><ul>' + row + '</ul><ul aria-hidden="true">' + row + '</ul></div>';
    });
  }

  /* --- One partner's profile: profile.html#koehler ----------------------- */
  function partnerId(p) { return p.sort.toLowerCase().replace(/[^a-z]+/g, '-'); }
  function initials(n) { return n.replace(/^Dr\. /, '').replace(/,.*$/, '').split(/\s+/).filter(function (w) { return !/\.$/.test(w); }).map(function (w) { return w.charAt(0); }).join('').slice(0, 2); }
  function portrait(p, cls) {
    return p.photo ? '<img class="' + cls + '" src="' + esc(p.photo) + '" alt="">' : '<span class="' + cls + '" aria-hidden="true">' + esc(initials(p.name)) + '</span>';
  }
  function initProfile() {
    var host = document.getElementById('profile');
    if (!host) { return; }
    function draw(first) {
      var id = window.location.hash.slice(1), p = DATA.partners.filter(function (x) { return partnerId(x) === id; })[0];
      if (!p) { host.innerHTML = '<section class="band band--inner"><div class="wrap"><h1 tabindex="-1">Profile not found</h1><p class="lede"><a class="btn" href="partners.html">See every community partner</a></p></div></section>'; return; }
      var talks = (p.links || []).map(function (l) { return { l: l, s: sessionAt(l.href) }; }).filter(function (t) { return t.s; });
      host.innerHTML = '<section class="band band--inner prof"><div class="wrap"><p class="crumb"><a class="back" href="partners.html">← All community partners</a></p>' +
        '<div class="prof__head">' + portrait(p, 'prof__pic') + '<div><p class="label">' + esc(p.field) + '</p><h1 tabindex="-1">' + esc(p.name) + '</h1><p class="lede">' + copy(p.org) + '</p></div></div></div></section>' +
        '<section class="section"><div class="wrap prof__cols"><div><h2>About</h2><p class="prof__bio">' + copy(p.bio) + '</p>' +
        '<h2>At the symposium</h2>' + (talks.length ? '<div class="rcards prof__talks">' + talks.map(function (t) {
          return '<a class="rcard" href="' + esc(slidesHref(t.s) || t.l.href) + '" target="_blank" rel="noopener noreferrer">' + (t.s.deck ? '<span class="rcard__pic"><img src="assets/slides/' + esc(t.s.deck.folder) + '/01.jpg" alt=""></span>' : '') +
            '<span class="rcard__txt"><strong>' + esc(t.s.title) + '</strong><span class="rcard__go">View slides<span class="ext" aria-hidden="true">↗</span><span class="vh"> (opens in a new tab)</span></span></span></a>';
        }).join('') + '</div>' : '<p>' + copy('[ADD MATERIALS]') + '</p>') +
        '<p>' + (p.years || []).slice().sort().reverse().map(function (y) { return '<a class="btn btn--line" href="symposium.html#y=' + esc(y) + '">See the ' + esc(y) + ' symposium →</a>'; }).join(' ') + '</p></div>' +
        '<aside class="card prof__side"><h2>Contact</h2><dl><dt>Email</dt><dd>' + copy(p.contact) + '</dd><dt>Organization</dt><dd>' + copy(p.org) + '</dd><dt>Website</dt><dd>' + copy(p.site || '[ADD LINK]') + '</dd></dl>' +
        '<a class="btn" href="contact.html#intro">Ask for an introduction</a><p class="prof__you">Is this you? <a href="contact.html#correction">Suggest a change</a></p></aside></div></section>';
      document.title = p.name + ' — CVAS';
      if (!first) { window.scrollTo({ top: 0, behavior: 'instant' }); }
    }
    window.addEventListener('hashchange', function () { draw(false); });
    draw(true);
  }

  function start() {
    initOrgs();
    initProfile();
    initVoices();
    initArticle();
    initContact();
    initMenu();
    initRsvp();
    initSymposium();
    initPartners();
    initHeaderPhotos();
    initResources();
    initOutboundLinks();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
}());
