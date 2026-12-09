/* TurkeyCare v2: menu toggle, language menu close, TOC state, WhatsApp click tracking (non-blocking). */
(function () {
  var d = document;
  d.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[data-wa]');
    if (a) { try { window.tcTrack && window.tcTrack(a.getAttribute('data-wa')); } catch (x) {} }
    var open = d.querySelector('details.langs[open]');
    if (open && !open.contains(ev.target)) open.removeAttribute('open');
  });
  d.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') {
      var open = d.querySelector('details.langs[open]');
      if (open) { open.removeAttribute('open'); open.querySelector('summary').focus(); }
    }
  });
  var btn = d.querySelector('.menu-btn'), nav = d.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var on = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', on ? 'true' : 'false');
      nav.classList.toggle('open', on);
    });
    nav.addEventListener('click', function (ev) {
      if (ev.target.closest('a')) { btn.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); }
    });
  }
  var toc = d.querySelector('details.toc');
  if (toc && window.matchMedia('(max-width: 960px)').matches) toc.removeAttribute('open');
  if (toc && 'IntersectionObserver' in window) {
    var links = toc.querySelectorAll('a[href^="#"]'), map = {};
    for (var i = 0; i < links.length; i++) map[links[i].getAttribute('href').slice(1)] = links[i];
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          for (var k in map) map[k].classList.remove('on');
          map[en.target.id].classList.add('on');
        }
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    for (var id in map) { var el = d.getElementById(id); if (el) io.observe(el); }
  }
})();
