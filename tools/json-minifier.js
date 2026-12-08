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

  function minify(text) {
    var parsed = JSON.parse(text);
    return JSON.stringify(parsed);
  }

  onAction('minify', function () {
    try {
      var before = control('input').value;
      if (!before.trim()) {
        setOutput('output', '');
        status('Paste some JSON first.', 'error');
        return;
      }
      var result = minify(before);
      setOutput('output', result);
      status('Minified — reduced from ' + before.length + ' to ' + result.length + ' characters.', 'ok');
    } catch (err) {
      setOutput('output', '');
      status('Invalid JSON: ' + (err.message || 'could not parse'), 'error');
    }
  });
})();
