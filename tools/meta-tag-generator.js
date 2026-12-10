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

  function generate() {
    var title = (control('title').value || '').trim();
    var desc = (control('description').value || '').trim();
    var url = (control('url').value || '').trim();
    var image = (control('image').value || '').trim();

    if (!title && !desc) {
      setOutput('html', 'Please enter at least a title or description.');
      return;
    }

    var lines = [];
    if (title) {
      lines.push('<title>' + escapeHtml(title) + '</title>');
      lines.push('<meta name="title" content="' + escapeAttr(title) + '">');
      lines.push('<meta property="og:title" content="' + escapeAttr(title) + '">');
    }
    if (desc) {
      lines.push('<meta name="description" content="' + escapeAttr(desc) + '">');
      lines.push('<meta property="og:description" content="' + escapeAttr(desc) + '">');
    }
    if (url) {
      lines.push('<link rel="canonical" href="' + escapeAttr(url) + '">');
      lines.push('<meta property="og:url" content="' + escapeAttr(url) + '">');
    }
    if (image) {
      lines.push('<meta property="og:image" content="' + escapeAttr(image) + '">');
    }
    lines.push('<meta property="og:type" content="website">');

    setOutput('html', lines.join('\n'));
  }

  function escapeHtml(s) {
    return s.replace(/&/g, '&').replace(/</g, '<').replace(/>/g, '>');
  }
  function escapeAttr(s) {
    return s.replace(/&/g, '&').replace(/"/g, '"').replace(/</g, '<');
  }

  var btn = root.querySelector('[data-action="generate"]');
  if (btn) btn.addEventListener('click', generate);
})();
