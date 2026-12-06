/* SKYEditor 全站版本号：以后只改这一行。 */
window.SKYEDITOR_VERSION = 'Distant 1.0.0 内测版';

(function () {
  'use strict';

  function applySKYEditorVersion(root) {
    var version = window.SKYEDITOR_VERSION;
    if (!version) return;
    var nodes = (root || document).querySelectorAll('[data-skyeditor-version]');
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].textContent = version;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      applySKYEditorVersion(document);
    });
  } else {
    applySKYEditorVersion(document);
  }

  window.applySKYEditorVersion = applySKYEditorVersion;
})();
