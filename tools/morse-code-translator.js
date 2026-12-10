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

  var morseMap = {
    'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.', 'G': '--.', 'H': '....',
    'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..', 'M': '--', 'N': '-.', 'O': '---', 'P': '.--.',
    'Q': '--.-', 'R': '.-.', 'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-',
    'Y': '-.--', 'Z': '--..',
    '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-', '5': '.....',
    '6': '-....', '7': '--...', '8': '---..', '9': '----.',
    '.': '.-.-.-', ',': '--..--', '?': '..--..', "'": '.----.', '!': '-.-.--', '/': '-..-.',
    '(': '-.--.', ')': '-.--.-', '&': '.-...', ':': '---...', ';': '-.-.-.', '=': '-...-',
    '+': '.-.-.', '-': '-....-', '_': '..--.-', '"': '.-..-.', '$': '...-..-', '@': '.--.-.',
    ' ': '/'
  };
  var reverseMap = {};
  for (var k in morseMap) reverseMap[morseMap[k]] = k;

  function toMorse(text) {
    return text.toUpperCase().split('').map(function (ch) {
      return morseMap[ch] || '';
    }).filter(Boolean).join(' ');
  }

  function toText(morse) {
    return morse.trim().split(/\s+/).map(function (code) {
      if (code === '/') return ' ';
      return reverseMap[code] || '';
    }).join('');
  }

  onAction('to-morse', function () {
    var input = control('input').value || '';
    if (!input.trim()) {
      status('Enter some text first.', 'error');
      return;
    }
    setOutput('output', toMorse(input));
    status('Converted to Morse.', 'ok');
  });

  onAction('to-text', function () {
    var input = control('input').value || '';
    if (!input.trim()) {
      status('Enter some Morse first.', 'error');
      return;
    }
    setOutput('output', toText(input));
    status('Decoded from Morse.', 'ok');
  });
})();
