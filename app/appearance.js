'use strict';

(() => {
  const key = 'gymnastics-coach-appearance';
  const root = document.documentElement;
  function apply(theme) {
    root.dataset.theme = theme;
    document.querySelectorAll('[data-theme-choice]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.themeChoice === theme));
    });
    window.projectFiles?.setAppearance?.(theme);
  }
  let initial = 'graphite';
  try {
    if (localStorage.getItem(key) === 'ceramic') initial = 'ceramic';
  } catch { /* The preference still works for the current session. */ }
  root.dataset.theme = initial;
  document.addEventListener('DOMContentLoaded', () => {
    apply(initial);
    document.querySelectorAll('[data-theme-choice]').forEach(button => {
      button.addEventListener('click', () => {
        const theme = button.dataset.themeChoice;
        apply(theme);
        try { localStorage.setItem(key, theme); } catch { /* Session only. */ }
      });
    });
  });
})();
