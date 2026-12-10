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

  var mode = 'work'; // work or break
  var remaining = 25 * 60;
  var interval = null;
  var running = false;

  function updateDisplay() {
    var mins = Math.floor(remaining / 60);
    var secs = remaining % 60;
    setStats('display', [
      ['Minutes', mins],
      ['Seconds', secs],
      ['Mode', mode === 'work' ? 'Work' : 'Break']
    ]);
    setOutput('status', running ? (mode === 'work' ? 'Focusing…' : 'On break…') : 'Ready');
  }

  function tick() {
    if (remaining <= 0) {
      if (mode === 'work') {
        mode = 'break';
        remaining = (parseInt(control('break').value, 10) || 5) * 60;
      } else {
        mode = 'work';
        remaining = (parseInt(control('work').value, 10) || 25) * 60;
      }
    } else {
      remaining--;
    }
    updateDisplay();
  }

  function start() {
    if (running) return;
    if (remaining <= 0) {
      remaining = (mode === 'work' ? (parseInt(control('work').value, 10) || 25) : (parseInt(control('break').value, 10) || 5)) * 60;
    }
    running = true;
    interval = setInterval(tick, 1000);
    updateDisplay();
  }

  function pause() {
    running = false;
    if (interval) clearInterval(interval);
    interval = null;
    updateDisplay();
  }

  function reset() {
    pause();
    mode = 'work';
    remaining = (parseInt(control('work').value, 10) || 25) * 60;
    updateDisplay();
  }

  var startBtn = root.querySelector('[data-action="start"]');
  var pauseBtn = root.querySelector('[data-action="pause"]');
  var resetBtn = root.querySelector('[data-action="reset"]');
  if (startBtn) startBtn.addEventListener('click', start);
  if (pauseBtn) pauseBtn.addEventListener('click', pause);
  if (resetBtn) resetBtn.addEventListener('click', reset);

  // Update remaining if controls change while stopped
  ['work', 'break'].forEach(function (id) {
    var el = control(id);
    if (el) el.addEventListener('change', function () {
      if (!running && mode === 'work' && id === 'work') remaining = (parseInt(el.value, 10) || 25) * 60;
      if (!running && mode === 'break' && id === 'break') remaining = (parseInt(el.value, 10) || 5) * 60;
      updateDisplay();
    });
  });

  updateDisplay();
})();
