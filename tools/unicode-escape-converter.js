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

  function encode(text) {
    return Array.from(text).map(function (ch) {
      var code = ch.codePointAt(0);
      if (code > 0xFFFF) {
        var high = Math.floor((code - 0x10000) / 0x400) + 0xD800;
        var low = ((code - 0x10000) % 0x400) + 0xDC00;
        return '\\u' + high.toString(16).padStart(4, '0') + '\\u' + low.toString(16).padStart(4, '0');
      }
      return '\\u' + code.toString(16).padStart(4, '0');
    }).join('');
  }

  function decode(text) {
    return text.replace(/\\u([0-9a-fA-F]{4})/g, function (m, hex) {
      return String.fromCharCode(parseInt(hex, 16));
    });
  }

  function run(fn) {
    try {
      var before = control('input').value;
      var result = fn(before);
      setOutput('output', result);
      status('Done — ' + result.length + ' characters.', 'ok');
    } catch (err) {
      setOutput('output', '');
      status(err && err.message ? err.message : 'Could not process that input.', 'error');
    }
  }

  onAction('encode', function () { run(encode); });
  onAction('decode', function () { run(decode); });
})();
