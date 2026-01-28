import { themes, defaultTheme } from './themes.js';

/**
 * Get CSS variable value
 * @param token - CSS variable name (with or without --)
 */
export function getCSSVariable(token) {
  const varName = token.startsWith('--') ? token : `--${token}`;
  return getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
}

/**
 * Set CSS variable value
 * @param token - CSS variable name (with or without --)
 * @param value - Value to set
 * @param element - Element to set variable on (defaults to :root)
 */
export function setCSSVariable(token, value, element = document.documentElement) {
  const varName = token.startsWith('--') ? token : `--${token}`;
  element.style.setProperty(varName, value);
}

/**
 * Get current theme
 * @returns {string} Current theme name
 */
export function getCurrentTheme() {
  return document.documentElement.getAttribute('data-theme') || defaultTheme;
}

/**
 * Set theme
 * @param {string} themeName - Theme name (light, dark, ocean, sunset, forest, purple, slate, rose)
 * @param {boolean} persist - Whether to persist theme to localStorage
 */
export function setTheme(themeName, persist = true) {
  if (!themes[themeName]) {
    console.warn(`Theme "${themeName}" not found. Using default theme.`);
    themeName = defaultTheme;
  }

  document.documentElement.setAttribute('data-theme', themeName);

  if (persist && typeof localStorage !== 'undefined') {
    localStorage.setItem('theme', themeName);
  }

  // Dispatch custom event for theme change
  window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: themeName } }));
}

/**
 * Get saved theme from localStorage
 * @returns {string|null} Saved theme name or null
 */
export function getSavedTheme() {
  if (typeof localStorage !== 'undefined') {
    return localStorage.getItem('theme');
  }
  return null;
}

/**
 * Initialize theme from localStorage or system preference
 * @param {string} fallbackTheme - Fallback theme if no saved theme
 */
export function initializeTheme(fallbackTheme = defaultTheme) {
  const savedTheme = getSavedTheme();
  
  if (savedTheme) {
    setTheme(savedTheme, false);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    setTheme('dark', false);
  } else {
    setTheme(fallbackTheme, false);
  }

  // Listen for system theme changes
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!getSavedTheme()) {
        setTheme(e.matches ? 'dark' : 'light', false);
      }
    });
  }
}

/**
 * Get all available themes
 * @returns {Object} All theme definitions
 */
export function getAllThemes() {
  return themes;
}

/**
 * Get list of theme names
 * @returns {string[]} Array of theme names
 */
export function getThemeNames() {
  return Object.keys(themes);
}

// Export CSS path for consumers
export const cssPath = '@rohan016-dev/design-tokens/dist/global.css';

// Export theme data
export { themes, defaultTheme };

