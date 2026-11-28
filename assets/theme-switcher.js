import { Component } from '@theme/component';
import { themeProvider } from '@theme/theme-provider';

/**
 * Interactive Theme Switcher web component.
 * Renders preview cards dynamically from themeProvider.availableThemes
 * so adding a new theme to theme-config.js requires zero component edits.
 */
class ThemeSwitcher extends Component {
  /** @type {AbortController | null} */
  #abortController = null;

  connectedCallback() {
    super.connectedCallback();
    this.#abortController?.abort();
    this.#abortController = new AbortController();

    this.#renderCards();
    this.#syncActiveState(themeProvider.currentTheme);

    document.addEventListener(
      'theme:change',
      (event) => {
        const themeId = event?.detail?.themeId;
        if (typeof themeId === 'string') {
          this.#syncActiveState(themeId);
        }
      },
      { signal: this.#abortController.signal }
    );
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.#abortController?.abort();
    this.#abortController = null;
  }

  #renderCards() {
    const grid = this.refs.grid;
    if (!(grid instanceof HTMLElement)) return;

    grid.textContent = '';

    for (const theme of themeProvider.availableThemes) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'theme-card';
      button.dataset.themeId = theme.id;
      button.setAttribute('aria-pressed', 'false');
      button.setAttribute('aria-label', `Switch to ${theme.name} theme (${theme.tagline})`);

      const swatchesWrap = document.createElement('span');
      swatchesWrap.className = 'theme-card__swatches';
      swatchesWrap.setAttribute('aria-hidden', 'true');

      for (const color of theme.swatches) {
        const swatch = document.createElement('span');
        swatch.className = 'theme-card__swatch';
        swatch.style.backgroundColor = color;
        swatchesWrap.appendChild(swatch);
      }

      const meta = document.createElement('span');
      meta.className = 'theme-card__meta';

      const name = document.createElement('span');
      name.className = 'theme-card__name';
      name.textContent = theme.name;

      const tagline = document.createElement('span');
      tagline.className = 'theme-card__tagline';
      tagline.textContent = theme.tagline;

      const badge = document.createElement('span');
      badge.className = 'theme-card__badge';
      badge.textContent = 'Active';

      meta.append(name, tagline);
      button.append(swatchesWrap, meta, badge);

      button.addEventListener(
        'click',
        () => {
          themeProvider.setTheme(theme.id);
        },
        { signal: this.#abortController.signal }
      );

      grid.appendChild(button);
    }
  }

  /**
   * @param {string} activeId
   */
  #syncActiveState(activeId) {
    const grid = this.refs.grid;
    if (grid instanceof HTMLElement) {
      const buttons = grid.querySelectorAll('.theme-card');
      for (const btn of buttons) {
        if (!(btn instanceof HTMLButtonElement)) continue;
        const isActive = btn.dataset.themeId === activeId;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      }
    }

    const status = this.refs.status;
    if (status instanceof HTMLElement) {
      const activeTheme = themeProvider.getThemeById(activeId);
      if (activeTheme) {
        status.textContent = `Active theme: ${activeTheme.name}`;
      }
    }
  }
}

if (!customElements.get('theme-switcher')) {
  customElements.define('theme-switcher', ThemeSwitcher);
}
