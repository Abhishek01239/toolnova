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

  function calculate() {
    var p = parseFloat(control('principal').value);
    var annualRate = parseFloat(control('rate').value);
    var years = parseFloat(control('years').value);

    if (isNaN(p) || isNaN(annualRate) || isNaN(years) || p <= 0 || years <= 0) {
      setStats('result', [['Error', 'Please enter positive numbers for all fields']]);
      return;
    }

    var monthlyRate = annualRate / 100 / 12;
    var n = years * 12;
    var payment;
    if (monthlyRate === 0) {
      payment = p / n;
    } else {
      payment = p * (monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);
    }
    var totalPaid = payment * n;
    var totalInterest = totalPaid - p;

    setStats('result', [
      ['Monthly payment', payment.toFixed(2)],
      ['Total interest', totalInterest.toFixed(2)],
      ['Total paid', totalPaid.toFixed(2)],
      ['Number of payments', n]
    ]);
  }

  var btn = root.querySelector('[data-action="calculate"]');
  if (btn) btn.addEventListener('click', calculate);
})();
