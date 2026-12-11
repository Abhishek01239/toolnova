(function () {
  'use strict';
  var root = document.getElementById('tool-app');
  if (!root) return;
  function control(id) { return root.querySelector('[data-control="' + id + '"]'); }
  function outputEl(id) { return root.querySelector('[data-output="' + id + '"]'); }
  function setOutput(id, value) {
    var el = outputEl(id);
    if (!el) return;
    if ('value' in el) { el.value = value; } else { el.textContent = value; }
  }
  function onAction(id, fn) {
    var btn = root.querySelector('[data-action="' + id + '"]');
    if (btn) btn.addEventListener('click', function () { fn(btn); });
  }
  function status(msg, kind) {
    var el = root.querySelector('[data-status]');
    if (!el) return;
    el.textContent = msg || '';
    el.className = 'status' + (kind ? ' ' + kind : '');
  }

  var basic = { a: '4', e: '3', i: '1', o: '0', s: '5', t: '7' };
  var extended = Object.assign({}, basic, { l: '1', g: '9', b: '8', z: '2' });

  onAction('convert', function () {
    var text = (control('input').value || '').toLowerCase();
    var style = control('style').value || 'basic';
    var map = style === 'extended' ? extended : basic;
    var result = text.split('').map(function (c) { return map[c] || c; }).join('');
    setOutput('output', result);
    status('Converted to leet speak.', 'ok');
  });
})();
