(function () {
  'use strict';
  var root = document.getElementById('tool-app');
  if (!root) return;
  function control(id) { return root.querySelector('[data-control="' + id + '"]'); }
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

  function parse() {
    var input = control('url').value.trim();
    if (!input) {
      setStats('result', [['Error', 'Please enter a URL']]);
      return;
    }
    try {
      var u = new URL(input);
      var params = [];
      u.searchParams.forEach(function (v, k) {
        params.push(k + '=' + v);
      });
      setStats('result', [
        ['Protocol', u.protocol],
        ['Hostname', u.hostname],
        ['Port', u.port || '(default)'],
        ['Pathname', u.pathname || '/'],
        ['Search', u.search || '(none)'],
        ['Query params', params.length ? params.join(', ') : '(none)'],
        ['Hash', u.hash || '(none)'],
        ['Origin', u.origin]
      ]);
    } catch (e) {
      setStats('result', [['Error', 'Invalid URL: ' + e.message]]);
    }
  }

  var btn = root.querySelector('[data-action="parse"]');
  if (btn) btn.addEventListener('click', parse);
  var input = control('url');
  if (input) input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') parse();
  });
})();
