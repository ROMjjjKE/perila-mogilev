(function () {
  'use strict';
  var drawer = document.getElementById('drawer');
  var open = document.getElementById('burger');
  var close = document.querySelector('[data-close]');
  var lastFocus = null;

  function setDrawer(state) {
    if (!drawer) return;
    drawer.setAttribute('data-open', state ? 'true' : 'false');
    document.body.style.overflow = state ? 'hidden' : '';
    if (open) open.setAttribute('aria-expanded', state ? 'true' : 'false');
    if (state) {
      lastFocus = document.activeElement;
      var f = drawer.querySelector('a, button');
      if (f) f.focus();
    } else if (lastFocus) { lastFocus.focus(); }
  }
  if (open) open.addEventListener('click', function () { setDrawer(true); });
  if (close) close.addEventListener('click', function () { setDrawer(false); });
  if (drawer) drawer.addEventListener('click', function (e) { if (e.target === drawer) setDrawer(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer && drawer.getAttribute('data-open') === 'true') setDrawer(false);
    if (e.key === 'Tab' && drawer && drawer.getAttribute('data-open') === 'true') {
      var items = drawer.querySelectorAll('a, button');
      if (!items.length) return;
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  /* подбор марки стали по условиям */
  var pick = document.querySelector('[data-pick]');
  if (pick) {
    var outSteel = pick.querySelector('[data-out-steel]');
    var outWhy = pick.querySelector('[data-out-why]');
    var data = {
      street: ['AISI 304', 'Улица, влажная зона, дождь и перепады температур: 304 держит коррозию заметно лучше, чем 201.'],
      wet: ['AISI 304', 'Ванная, санузел, бассейн у стены, помывочная: постоянно влажно, поэтому 201 не советуем.'],
      pool: ['AISI 316', 'Бассейн, баня, парная: хлор и пар, здесь нужен 316 — в нём молибден, он держит агрессивную среду.'],
      home: ['AISI 201', 'Сухое помещение без постоянной влаги: 201 дешевле и для таких условий подходит.']
    };
    function render() {
      var c = pick.querySelector('input:checked');
      var v = c ? data[c.value] : null;
      if (!v) return;
      outSteel.textContent = v[0];
      outWhy.textContent = v[1];
    }
    pick.addEventListener('change', render);
    render();
  }
})();
