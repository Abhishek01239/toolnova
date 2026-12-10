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

  onAction('calculate', function () {
    var bill = parseFloat(control('bill').value) || 0;
    var tipPct = parseFloat(control('tip').value) || 0;
    var people = Math.max(1, parseInt(control('people').value, 10) || 1);
    if (bill <= 0) {
      status('Enter a positive bill amount.', 'error');
      return;
    }
    var tip = bill * (tipPct / 100);
    var total = bill + tip;
    var per = total / people;
    setOutput('tip-amount', tip.toFixed(2));
    setOutput('total', total.toFixed(2));
    setOutput('per-person', per.toFixed(2));
    setStats('summary', [
      ['Bill', bill.toFixed(2)],
      ['Tip %', tipPct + '%'],
      ['People', String(people)],
      ['Tip', tip.toFixed(2)],
      ['Total', total.toFixed(2)],
      ['Per person', per.toFixed(2)]
    ]);
    status('Calculated.', 'ok');
  });
})();
