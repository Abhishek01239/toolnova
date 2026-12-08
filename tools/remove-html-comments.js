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

  function removeComments(html) {
    return html.replace(/<!--[\s\S]*?-->/g, '');
  }

  onAction('remove', function () {
    try {
      var before = control('input').value;
      var result = removeComments(before);
      setOutput('output', result);
      status('Comments removed. ' + (before.length - result.length) + ' characters deleted.', 'ok');
    } catch (err) {
      setOutput('output', '');
      status('Could not process the input.', 'error');
    }
  });
})();
