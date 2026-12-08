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

  function parseDelimited(text, delimiter) {
    var rows = [];
    var row = [];
    var field = '';
    var inQuotes = false;
    var i = 0;
    while (i < text.length) {
      var c = text[i];
      if (inQuotes) {
        if (c === '"') {
          if (text[i + 1] === '"') {
            field += '"';
            i += 2;
            continue;
          }
          inQuotes = false;
          i++;
          continue;
        }
        field += c;
        i++;
        continue;
      }
      if (c === '"') {
        inQuotes = true;
        i++;
        continue;
      }
      if (c === delimiter) {
        row.push(field);
        field = '';
        i++;
        continue;
      }
      if (c === '\n' || c === '\r') {
        if (c === '\r' && text[i + 1] === '\n') i++;
        row.push(field);
        rows.push(row);
        row = [];
        field = '';
        i++;
        continue;
      }
      field += c;
      i++;
    }
    row.push(field);
    if (row.length > 1 || row[0] !== '') rows.push(row);
    return rows;
  }

  function serialize(rows, delimiter) {
    return rows.map(function (row) {
      return row.map(function (field) {
        if (field.includes(delimiter) || field.includes('"') || field.includes('\n') || field.includes('\r')) {
          return '"' + field.replace(/"/g, '""') + '"';
        }
        return field;
      }).join(delimiter);
    }).join('\n');
  }

  function convert(text, from, to) {
    var rows = parseDelimited(text, from);
    return serialize(rows, to);
  }

  onAction('to-csv', function () {
    try {
      var before = control('input').value;
      var result = convert(before, '\t', ',');
      setOutput('output', result);
      status('Converted TSV to CSV.', 'ok');
    } catch (err) {
      setOutput('output', '');
      status('Could not convert the input.', 'error');
    }
  });

  onAction('to-tsv', function () {
    try {
      var before = control('input').value;
      var result = convert(before, ',', '\t');
      setOutput('output', result);
      status('Converted CSV to TSV.', 'ok');
    } catch (err) {
      setOutput('output', '');
      status('Could not convert the input.', 'error');
    }
  });
})();
