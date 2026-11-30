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
  function status(msg, kind) {
    var el = root.querySelector('[data-status]');
    if (!el) return;
    el.textContent = msg || '';
    el.className = 'status' + (kind ? ' ' + kind : '');
  }

  function removeDiacritics(text) {
    return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  var btn = root.querySelector('[data-action="remove"]');
  if (btn) {
    btn.addEventListener('click', function () {
      try {
        var before = control('input').value || '';
        var result = removeDiacritics(before);
        setOutput('output', result);
        status('Done — ' + result.length + ' characters.', 'ok');
      } catch (err) {
        setOutput('output', '');
        status(err && err.message ? err.message : 'Something went wrong.', 'error');
      }
    });
  }
})();
