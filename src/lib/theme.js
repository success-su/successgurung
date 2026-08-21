export const THEME_STORAGE_KEY = 'theme';

export function getStoredTheme() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function applyTheme(theme) {
  const root = document.documentElement;
  if (theme === 'light') {
    root.classList.add('light');
  } else {
    root.classList.remove('light');
  }
}

export function setTheme(theme) {
  applyTheme(theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    /* localStorage unavailable (e.g. private mode) — theme just won't persist */
  }
}

export function getCurrentTheme() {
  return document.documentElement.classList.contains('light') ? 'light' : 'dark';
}
