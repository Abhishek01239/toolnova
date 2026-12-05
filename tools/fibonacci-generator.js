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
  function status(msg) {
    var el = root.querySelector('[data-status]');
    if (el) el.textContent = msg || '';
  }

  function generate() {
    var n = parseInt(control('terms').value, 10);
    if (isNaN(n) || n < 1 || n > 100) {
      setOutput('sequence', '');
      status('Please enter a whole number between 1 and 100.');
      return;
    }
    if (n === 1) {
      setOutput('sequence', '0');
      status('Generated 1 term.');
      return;
    }
    var seq = [0, 1];
    for (var i = 2; i < n; i++) {
      seq.push(seq[i - 1] + seq[i - 2]);
    }
    setOutput('sequence', seq.slice(0, n).join(', '));
    status('Generated ' + n + ' terms.');
  }

  var btn = root.querySelector('[data-action="generate"]');
  if (btn) btn.addEventListener('click', generate);
  generate();
})();
