// Language detection and switching
(function() {
  'use strict';

  const LANG_KEY = 'preferred-language';
  const LANGUAGES = {
    EN: 'en',
    ZH: 'zh'
  };

  // Get current language from URL
  function getCurrentLanguage() {
    return window.location.pathname.startsWith('/zh') ? LANGUAGES.ZH : LANGUAGES.EN;
  }

  // Detect browser language
  function detectBrowserLanguage() {
    const browserLang = navigator.language || navigator.userLanguage;
    return browserLang.startsWith('zh') ? LANGUAGES.ZH : LANGUAGES.EN;
  }

  // Get stored language preference
  function getStoredLanguage() {
    return localStorage.getItem(LANG_KEY);
  }

  // Save language preference
  function saveLanguage(lang) {
    localStorage.setItem(LANG_KEY, lang);
  }

  function redirectToLanguage(targetLang) {
    if (targetLang === getCurrentLanguage()) return;
    const lang = targetLang === LANGUAGES.ZH ? 'zh-Hans' : 'en';
    const alternate = document.querySelector(`link[hreflang="${lang}"]`);
    if (alternate) window.location.href = alternate.href;
  }

  // Auto-redirect on first visit
  function autoRedirect() {
    const storedLang = getStoredLanguage();
    const currentLang = getCurrentLanguage();

    // If user has a stored preference, respect it
    if (storedLang && storedLang !== currentLang) {
      redirectToLanguage(storedLang);
      return;
    }

    // If no stored preference, check browser language on first visit
    if (!storedLang) {
      const browserLang = detectBrowserLanguage();
      if (browserLang !== currentLang) {
        saveLanguage(browserLang);
        redirectToLanguage(browserLang);
      } else {
        saveLanguage(currentLang);
      }
    }
  }

  // Initialize language toggle
  function initLanguageToggle() {
    const toggle = document.getElementById('languageToggle');
    if (!toggle) return;

    const currentLang = getCurrentLanguage();
    const toggleText = toggle.nextElementSibling.querySelector('.toggle-text');

    // Set initial state
    toggle.checked = currentLang === LANGUAGES.ZH;
    if (toggleText) {
      toggleText.textContent = currentLang === LANGUAGES.ZH ? '中文' : 'EN';
    }

    // Handle toggle change
    toggle.addEventListener('change', function() {
      const targetLang = this.checked ? LANGUAGES.ZH : LANGUAGES.EN;
      saveLanguage(targetLang);
      redirectToLanguage(targetLang);
    });
  }

  // Run on page load
  document.addEventListener('DOMContentLoaded', function() {
    autoRedirect();
    initLanguageToggle();
  });
})();