/* ViSteps – Ansicht und Schriftgröße für alle Seiten.
   Gespeichert nur im Browser des Geräts (localStorage, Schlüssel "visteps-ui"), keine Übertragung. */
(function () {
  var KEY = 'visteps-ui';
  var root = document.documentElement;
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function save(patch) {
    var ui = load();
    for (var k in patch) ui[k] = patch[k];
    try { localStorage.setItem(KEY, JSON.stringify(ui)); } catch (e) {}
    return ui;
  }
  function apply(ui) {
    root.setAttribute('data-ui', ui.theme || 'auto');
    if (!ui.size || ui.size === 'm') root.removeAttribute('data-size'); else root.setAttribute('data-size', ui.size);
  }
  apply(load());

  function mark(group, attr, value) {
    var items = group.querySelectorAll('[role=radio]');
    for (var i = 0; i < items.length; i++) {
      var on = items[i].getAttribute(attr) === value;
      items[i].setAttribute('aria-checked', on ? 'true' : 'false');
      items[i].tabIndex = on ? 0 : -1;
    }
  }
  function keys(group) {
    group.addEventListener('keydown', function (e) {
      var items = Array.prototype.slice.call(group.querySelectorAll('[role=radio]'));
      var i = items.indexOf(document.activeElement); if (i < 0) return;
      var j = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % items.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = (i - 1 + items.length) % items.length;
      if (j === null) return;
      e.preventDefault(); items[j].focus(); items[j].click();
    });
  }
  document.addEventListener('DOMContentLoaded', function () {
    var t = document.getElementById('vsTheme'), s = document.getElementById('vsSize');
    if (!t || !s) return;
    function refresh() { var ui = load(); apply(ui); mark(t, 'data-v', ui.theme || 'auto'); mark(s, 'data-v', ui.size || 'm'); }
    t.addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (b) { save({ theme: b.getAttribute('data-v') }); refresh(); } });
    s.addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (b) { save({ size: b.getAttribute('data-v') }); refresh(); } });
    keys(t); keys(s); refresh();
  });
})();
