import {
  THEMES,
  DEFAULT_LIGHT_THEME,
  DEFAULT_DARK_THEME,
  THEME_STORAGE_KEY
} from '@theme/theme-config';

/**
 * Central ThemeProvider managing active theme state, CSS token injection,
 * localStorage persistence, and system color-scheme fallback.
 */
class ThemeProvider {
  /** @type {string} */
  #currentThemeId;

  constructor() {
    this.#currentThemeId = this.#resolveInitialTheme();
    this.#applyTheme(this.#currentThemeId, false);
    this.#watchSystemPreference();
  }

  /** @returns {string} */
  get currentTheme() {
    return this.#currentThemeId;
  }

  /** @returns {typeof THEMES} */
  get availableThemes() {
    return THEMES;
  }

  /**
   * Finds a theme object by ID.
   * @param {string} id
   */
  getThemeById(id) {
    return THEMES.find((theme) => theme.id === id) || null;
  }

  /**
   * Sets and persists the active theme.
   * @param {string} themeId
   */
  setTheme(themeId) {
    const theme = this.getThemeById(themeId);
    if (!theme) return;

    this.#currentThemeId = theme.id;
    this.#applyTheme(theme.id, true);
  }

  /** @returns {string} */
  #resolveInitialTheme() {
    const attrTheme = document.documentElement.getAttribute('data-theme');
    if (attrTheme && this.getThemeById(attrTheme)) {
      return attrTheme;
    }

    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved && this.getThemeById(saved)) {
        return saved;
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }

    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    return prefersDark ? DEFAULT_DARK_THEME : DEFAULT_LIGHT_THEME;
  }

  /**
   * Applies data-theme attribute and syncs config tokens on <html>.
   * @param {string} themeId
   * @param {boolean} persist
   */
  #applyTheme(themeId, persist) {
    const root = document.documentElement;
    root.setAttribute('data-theme', themeId);

    const theme = this.getThemeById(themeId);
    if (theme?.tokens) {
      for (const [token, value] of Object.entries(theme.tokens)) {
        root.style.setProperty(token, value);
      }
    }

    if (persist) {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, themeId);
      } catch {
        // Ignore storage errors
      }
    }

    document.dispatchEvent(
      new CustomEvent('theme:change', {
        detail: { themeId, theme }
      })
    );
  }

  #watchSystemPreference() {
    const mediaQuery = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!mediaQuery) return;

    mediaQuery.addEventListener('change', (event) => {
      try {
        if (window.localStorage.getItem(THEME_STORAGE_KEY)) return;
      } catch {
        return;
      }
      const nextTheme = event.matches ? DEFAULT_DARK_THEME : DEFAULT_LIGHT_THEME;
      this.#currentThemeId = nextTheme;
      this.#applyTheme(nextTheme, false);
    });
  }
}

export const themeProvider = new ThemeProvider();
