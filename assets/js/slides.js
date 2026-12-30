/* ==========================================================================
   CVAS — one talk's slides on their own page (the files in slides/)
   Each page names its deck in <body data-deck="2025/nokes">. The title, the
   speaker and the number of slides come from data.js.
   ========================================================================== */
(function () {
  'use strict';
  var id = document.body.getAttribute('data-deck'), year, talk;
  window.CVAS_DATA.years.forEach(function (y) {
    y.sessions.forEach(function (s) { if (s.deck && s.deck.folder === id) { year = y; talk = s; } });
  });
  if (!talk) { return; }

  var total = talk.deck.pages, at = 0;
  var track = document.getElementById('track'), strip = document.getElementById('strip'),
      count = document.getElementById('count'), prev = document.getElementById('prev'), next = document.getElementById('next');

  document.getElementById('title').textContent = talk.title;
  document.getElementById('who').textContent = talk.speaker + ' · ' + year.year + (talk.deck.complete ? '' : ' · Selected slides');
  document.getElementById('session').href = '../symposium.html#y=' + year.year + '&s=' + talk.id;

  for (var n = 1; n <= total; n++) {
    var src = '../assets/slides/' + id + '/' + (n < 10 ? '0' : '') + n + '.jpg', load = n > 2 ? ' loading="lazy"' : '';
    track.insertAdjacentHTML('beforeend', '<li><img src="' + src + '"' + load + ' alt="Slide ' + n + ' of ' + total + '"></li>');
    strip.insertAdjacentHTML('beforeend', '<button type="button" aria-label="Go to slide ' + n + '"><img src="' + src + '" loading="lazy" alt=""></button>');
  }

  function show(i) {
    at = i;
    count.textContent = 'Slide ' + (i + 1) + ' of ' + total;
    prev.disabled = i === 0;
    next.disabled = i === total - 1;
    for (var k = 0; k < total; k++) { strip.children[k].setAttribute('aria-current', k === i); }
    var b = strip.children[i];
    strip.scrollLeft = b.offsetLeft - (strip.clientWidth - b.clientWidth) / 2;
  }
  function go(i) {
    i = Math.max(0, Math.min(total - 1, i));
    show(i);
    track.scrollTo({ left: i * track.clientWidth, behavior: 'instant' });
  }

  prev.addEventListener('click', function () { go(at - 1); });
  next.addEventListener('click', function () { go(at + 1); });
  strip.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (b) { go(Array.prototype.indexOf.call(strip.children, b)); }
  });
  document.addEventListener('keydown', function (e) {
    var step = { ArrowLeft: at - 1, ArrowRight: at + 1, Home: 0, End: total - 1 }[e.key];
    if (step !== undefined) { e.preventDefault(); go(step); }
  });
  /* a swipe or trackpad moves the track itself */
  track.addEventListener('scroll', function () {
    var i = Math.round(track.scrollLeft / track.clientWidth);
    if (i !== at) { show(i); }
  });
  window.addEventListener('resize', function () { go(at); });
  show(0);
}());
