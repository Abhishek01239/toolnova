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
  function setStats(id, entries) {
    var el = outputEl(id);
    if (!el) return;
    // Clear nodes without invoking the HTML parser.
    el.replaceChildren();
    entries.forEach(function (pair) {
      var wrap = document.createElement('div');
      wrap.className = 'stat';
      var dt = document.createElement('dt');
      dt.textContent = String(pair[0] == null ? '' : pair[0]);
      var dd = document.createElement('dd');
      dd.textContent = String(pair[1] == null ? '' : pair[1]);
      wrap.appendChild(dt);
      wrap.appendChild(dd);
      el.appendChild(wrap);
    });
  }
  function readControls(defs) {
    var vals = {};
    defs.forEach(function (d) {
      var el = control(d.id);
      if (!el) { vals[d.id] = d.value; return; }
      if (d.type === 'checkbox') vals[d.id] = el.checked;
      else if (d.type === 'number' || d.type === 'range') vals[d.id] = parseFloat(el.value) || 0;
      else vals[d.id] = el.value;
    });
    return vals;
  }

  var encode = function binaryEncode(text) {
  var bytes = new TextEncoder().encode(text);
  var out = [];
  for (var i = 0; i < bytes.length; i++) {
    out.push(bytes[i].toString(2).padStart(8, '0'));
  }
  return out.join(' ');
};
  var decode = function binaryDecode(text) {
  var groups = String(text).trim().split(/[\s,]+/).filter(Boolean);
  if (!groups.length || !groups.every(function (g) { return /^[01]{8}$/.test(g); })) {
    throw new Error('Binary must be 8-bit groups like 01001000 01101001.');
  }
  var bytes = new Uint8Array(groups.map(function (g) { return parseInt(g, 2); }));
  return new TextDecoder().decode(bytes);
};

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
