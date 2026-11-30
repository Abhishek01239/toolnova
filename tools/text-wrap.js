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

  function wrapText(text, width) {
    width = Math.max(10, Math.min(500, parseInt(width, 10) || 80));
    return text.split(/\r?\n/).map(function (line) {
      if (line.length <= width) return line;
      var words = line.split(/\s+/);
      var result = [];
      var current = '';
      words.forEach(function (word) {
        if (!word) return;
        if (current.length + word.length + (current ? 1 : 0) <= width) {
          current += (current ? ' ' : '') + word;
        } else {
          if (current) result.push(current);
          current = word;
        }
      });
      if (current) result.push(current);
      return result.join('\n');
    }).join('\n');
  }

  var btn = root.querySelector('[data-action="wrap"]');
  if (btn) {
    btn.addEventListener('click', function () {
      try {
        var before = control('input').value || '';
        var width = control('width').value;
        var result = wrapText(before, width);
        setOutput('output', result);
        var lines = result.split('\n').length;
        status('Done — ' + lines + ' lines.', 'ok');
      } catch (err) {
        setOutput('output', '');
        status(err && err.message ? err.message : 'Something went wrong.', 'error');
      }
    });
  }
})();
