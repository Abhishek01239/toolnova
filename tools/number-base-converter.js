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

  onAction('convert', function () {
    var raw = (control('input').value || '').trim();
    var from = parseInt(control('from').value, 10);
    var to = parseInt(control('to').value, 10);
    if (!raw) {
      status('Enter a number.', 'error');
      setOutput('output', '');
      return;
    }
    try {
      var num = parseInt(raw, from);
      if (isNaN(num)) throw new Error('Invalid number for base ' + from);
      var result = num.toString(to).toUpperCase();
      setOutput('output', result);
      status('Converted successfully.', 'ok');
    } catch (e) {
      setOutput('output', '');
      status(e.message || 'Conversion failed.', 'error');
    }
  });
})();
