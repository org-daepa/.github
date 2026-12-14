/* DAEPA site behavior: theme preference and theme-aware SVG assets. */
(() => {
  'use strict';

  const root = document.documentElement;
  const toggle = document.querySelector('[data-theme-toggle]');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const themeImages = document.querySelectorAll('[data-theme-light][data-theme-dark]');
  const systemTheme = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  const storageKey = 'daepa-theme';

  function readSavedTheme() {
    try {
      const saved = window.localStorage.getItem(storageKey);
      return saved === 'light' || saved === 'dark' ? saved : null;
    } catch (error) {
      return null;
    }
  }

  function updateThemeAssets(theme) {
    themeImages.forEach((image) => {
      const nextSource = theme === 'dark' ? image.dataset.themeDark : image.dataset.themeLight;
      if (nextSource && image.getAttribute('src') !== nextSource) image.setAttribute('src', nextSource);
    });
  }

  function applyTheme(theme, options = {}) {
    const activeTheme = theme === 'dark' ? 'dark' : 'light';
    const isDark = activeTheme === 'dark';
    root.dataset.theme = activeTheme;
    updateThemeAssets(activeTheme);

    if (toggle) {
      toggle.textContent = isDark ? 'Light theme' : 'Dark theme';
      toggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
      toggle.setAttribute('aria-pressed', String(isDark));
    }
    if (metaTheme) metaTheme.setAttribute('content', isDark ? '#17283A' : '#F7F5EF');

    if (options.persist) {
      try { window.localStorage.setItem(storageKey, activeTheme); } catch (error) { /* Storage may be disabled. */ }
    }
  }

  const savedTheme = readSavedTheme();
  applyTheme(savedTheme || (systemTheme && systemTheme.matches ? 'dark' : 'light'));

  if (toggle) {
    toggle.addEventListener('click', () => {
      applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', { persist: true });
    });
  }

  if (systemTheme && systemTheme.addEventListener) {
    systemTheme.addEventListener('change', (event) => {
      if (!readSavedTheme()) applyTheme(event.matches ? 'dark' : 'light');
    });
  }
})();
