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

  function randomMac(sep) {
    var bytes = [];
    for (var i = 0; i < 6; i++) {
      bytes.push(Math.floor(Math.random() * 256));
    }
    // Locally administered, unicast
    bytes[0] = (bytes[0] & 0xFE) | 0x02;
    return bytes.map(function (b) {
      return b.toString(16).toUpperCase().padStart(2, '0');
    }).join(sep);
  }

  onAction('generate', function () {
    var count = parseInt(control('count').value, 10) || 5;
    if (count < 1) count = 1;
    if (count > 50) count = 50;
    var sep = control('separator').value || ':';
    var lines = [];
    for (var i = 0; i < count; i++) {
      lines.push(randomMac(sep));
    }
    setOutput('output', lines.join('\n'));
    status('Generated ' + count + ' MAC address' + (count === 1 ? '' : 'es') + '.', 'ok');
  });
})();
