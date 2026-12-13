// The URL determines the language. Only an explicit switch navigates away.
(function() {
  'use strict';

  const toggle = document.getElementById('languageToggle');
  if (!toggle) return;

  // Restore the server-rendered state when returning via browser history.
  window.addEventListener('pageshow', function() {
    toggle.checked = toggle.defaultChecked;
  });

  toggle.addEventListener('change', function() {
    const lang = toggle.checked ? 'zh-Hans' : 'en';
    const alternate = document.querySelector(`link[hreflang="${lang}"]`);
    if (alternate) window.location.href = alternate.href;
  });
})();
