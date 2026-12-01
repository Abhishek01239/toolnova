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

  function xmlToJson(node) {
    var obj = {};
    if (node.nodeType === 3) return node.nodeValue.trim();
    if (node.nodeType === 1) {
      if (node.attributes && node.attributes.length) {
        obj['@attributes'] = {};
        for (var i = 0; i < node.attributes.length; i++) {
          var attr = node.attributes[i];
          obj['@attributes'][attr.nodeName] = attr.nodeValue;
        }
      }
      if (node.hasChildNodes()) {
        for (var j = 0; j < node.childNodes.length; j++) {
          var child = node.childNodes[j];
          var childName = child.nodeName;
          if (child.nodeType === 3 && child.nodeValue.trim() === '') continue;
          var value = xmlToJson(child);
          if (typeof value === 'string' && value === '') continue;
          if (obj[childName]) {
            if (!Array.isArray(obj[childName])) obj[childName] = [obj[childName]];
            obj[childName].push(value);
          } else {
            obj[childName] = value;
          }
        }
      }
    }
    return obj;
  }

  function convert() {
    var xml = control('input').value.trim();
    if (!xml) {
      setOutput('output', '');
      return;
    }
    try {
      var parser = new DOMParser();
      var doc = parser.parseFromString(xml, 'application/xml');
      var error = doc.querySelector('parsererror');
      if (error) {
        setOutput('output', 'Invalid XML: ' + (error.textContent || 'parse error'));
        return;
      }
      var rootNode = doc.documentElement;
      var result = {};
      result[rootNode.nodeName] = xmlToJson(rootNode);
      setOutput('output', JSON.stringify(result, null, 2));
    } catch (e) {
      setOutput('output', 'Error: ' + e.message);
    }
  }

  var btn = root.querySelector('[data-action="convert"]');
  if (btn) btn.addEventListener('click', convert);
})();
