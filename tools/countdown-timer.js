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

  var interval = null;

  function update() {
    var val = control('target').value;
    if (!val) {
      setStats('display', [['Status', 'Choose a target date']]);
      return;
    }
    var target = new Date(val + "T23:59:59");
    var now = new Date();
    var diff = target - now;
    if (diff <= 0) {
      setStats('display', [
        ['Days', 0],
        ['Hours', 0],
        ['Minutes', 0],
        ['Seconds', 0],
        ['Status', 'Time reached']
      ]);
      if (interval) clearInterval(interval);
      return;
    }
    var days = Math.floor(diff / (1000 * 60 * 60 * 24));
    var hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    var minutes = Math.floor((diff / (1000 * 60)) % 60);
    var seconds = Math.floor((diff / 1000) % 60);
    setStats('display', [
      ['Days', days],
      ['Hours', hours],
      ['Minutes', minutes],
      ['Seconds', seconds]
    ]);
  }

  function start() {
    if (interval) clearInterval(interval);
    update();
    interval = setInterval(update, 1000);
  }

  function stop() {
    if (interval) clearInterval(interval);
    interval = null;
  }

  var startBtn = root.querySelector('[data-action="start"]');
  var stopBtn = root.querySelector('[data-action="stop"]');
  if (startBtn) startBtn.addEventListener('click', start);
  if (stopBtn) stopBtn.addEventListener('click', stop);
  var input = control('target');
  if (input) input.addEventListener('change', function () {
    if (interval) update();
  });
})();
