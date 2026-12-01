(function () {
  'use strict';
  var root = document.getElementById('tool-app');
  if (!root) return;
  function control(id) { return root.querySelector('[data-control="' + id + '"]'); }
  function setOutput(id, value) {
    var el = root.querySelector('[data-output="' + id + '"]');
    if (!el) return;
    if ('value' in el) { el.value = value; } else { el.textContent = value; }
  }
  function setStats(id, entries) {
    var el = root.querySelector('[data-output="' + id + '"]');
    if (!el) return;
    el.innerHTML = '';
    entries.forEach(function (pair) {
      var wrap = document.createElement('div');
      wrap.className = 'stat';
      var dt = document.createElement('dt');
      dt.textContent = pair[0];
      var dd = document.createElement('dd');
      dd.textContent = pair[1];
      wrap.appendChild(dt);
      wrap.appendChild(dd);
      el.appendChild(wrap);
    });
  }

  function parseTime(str) {
    var m = String(str || '').trim().match(/^(\d{1,2}):(\d{2})$/);
    if (!m) return null;
    var h = parseInt(m[1], 10);
    var min = parseInt(m[2], 10);
    if (h < 0 || h > 23 || min < 0 || min > 59) return null;
    return h * 60 + min;
  }

  function calculate() {
    var start = parseTime(control('start').value);
    var end = parseTime(control('end').value);
    var brk = parseInt(control('break').value, 10) || 0;
    if (start === null || end === null) {
      setOutput('result', 'Invalid time format');
      setStats('details', []);
      return;
    }
    var minutes = end - start;
    if (minutes < 0) minutes += 24 * 60;
    minutes -= brk;
    if (minutes < 0) minutes = 0;
    var hours = minutes / 60;
    var hh = Math.floor(minutes / 60);
    var mm = minutes % 60;
    setOutput('result', hours.toFixed(2) + ' hours');
    setStats('details', [
      ['Total minutes', String(minutes)],
      ['Hours:minutes', hh + 'h ' + mm + 'm'],
      ['Break subtracted', brk + ' min'],
      ['Decimal hours', hours.toFixed(2)]
    ]);
  }

  var btn = root.querySelector('[data-action="calculate"]');
  if (btn) btn.addEventListener('click', calculate);
})();
