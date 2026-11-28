/**
 * Central Theme Configuration
 *
 * To add a new theme:
 * 1. Add a new object to the `THEMES` array below with a unique `id` and all `tokens`.
 * 2. No component or switcher code changes are required — ThemeProvider and
 *    ThemeSwitcher read directly from this config.
 */
export const DEFAULT_LIGHT_THEME = 'atelier-light';
export const DEFAULT_DARK_THEME = 'atelier-dark';
export const THEME_STORAGE_KEY = 'atelier-theme';

export const THEMES = [
  {
    id: 'atelier-light',
    name: 'Atelier Ivory',
    tagline: 'Warm Editorial Light',
    swatches: ['#faf9f6', '#ffffff', '#8b6f47', '#141413'],
    tokens: {
      '--theme-bg': '#faf9f6',
      '--theme-bg-image': 'none',
      '--theme-surface': '#ffffff',
      '--theme-surface-alt': '#f2efe9',
      '--theme-text': '#141413',
      '--theme-text-muted': '#5c5a55',
      '--theme-primary': '#141413',
      '--theme-primary-text': '#faf9f6',
      '--theme-secondary': '#ebe7df',
      '--theme-secondary-text': '#141413',
      '--theme-accent': '#8b6f47',
      '--theme-border': 'rgba(20, 20, 19, 0.12)',
      '--theme-border-width': '1px',
      '--theme-radius': '3px',
      '--theme-radius-pill': '999px',
      '--theme-shadow': '0 10px 30px rgba(20, 20, 19, 0.06)',
      '--theme-shadow-hover': '0 18px 42px rgba(20, 20, 19, 0.11)',
      '--theme-backdrop': 'none',
      '--theme-font-display': "'Georgia', 'Times New Roman', serif",
      '--theme-font-body': "var(--font-body--family, 'Inter', system-ui, sans-serif)",
      '--theme-space-section': 'clamp(3rem, 6vw, 5.5rem)',
      '--theme-space-card': 'clamp(1rem, 2vw, 1.75rem)'
    }
  },
  {
    id: 'atelier-dark',
    name: 'Obsidian Noir',
    tagline: 'High-Contrast Luxury Dark',
    swatches: ['#0e0e0d', '#181816', '#d4af37', '#f4f2ec'],
    tokens: {
      '--theme-bg': '#0e0e0d',
      '--theme-bg-image': 'none',
      '--theme-surface': '#181816',
      '--theme-surface-alt': '#22221f',
      '--theme-text': '#f4f2ec',
      '--theme-text-muted': '#a5a198',
      '--theme-primary': '#f4f2ec',
      '--theme-primary-text': '#0e0e0d',
      '--theme-secondary': '#262622',
      '--theme-secondary-text': '#f4f2ec',
      '--theme-accent': '#d4af37',
      '--theme-border': 'rgba(244, 242, 236, 0.14)',
      '--theme-border-width': '1px',
      '--theme-radius': '3px',
      '--theme-radius-pill': '999px',
      '--theme-shadow': '0 14px 36px rgba(0, 0, 0, 0.45)',
      '--theme-shadow-hover': '0 22px 50px rgba(0, 0, 0, 0.65)',
      '--theme-backdrop': 'none',
      '--theme-font-display': "'Georgia', 'Times New Roman', serif",
      '--theme-font-body': "var(--font-body--family, 'Inter', system-ui, sans-serif)",
      '--theme-space-section': 'clamp(3rem, 6vw, 5.5rem)',
      '--theme-space-card': 'clamp(1rem, 2vw, 1.75rem)'
    }
  },
  {
    id: 'glassmorphism',
    name: 'Frosted Velvet',
    tagline: 'Translucent Glassmorphism',
    swatches: ['#1d1830', '#31284e', '#a78bfa', '#f8fafc'],
    tokens: {
      '--theme-bg': '#171326',
      '--theme-bg-image': 'radial-gradient(circle at 15% 20%, rgba(167, 139, 250, 0.24), transparent 45%), radial-gradient(circle at 85% 75%, rgba(56, 189, 248, 0.2), transparent 50%), linear-gradient(135deg, #151124 0%, #241b3d 50%, #111c2b 100%)',
      '--theme-surface': 'rgba(255, 255, 255, 0.08)',
      '--theme-surface-alt': 'rgba(255, 255, 255, 0.13)',
      '--theme-text': '#f8fafc',
      '--theme-text-muted': '#cbd5e1',
      '--theme-primary': '#a78bfa',
      '--theme-primary-text': '#0f0b1a',
      '--theme-secondary': 'rgba(255, 255, 255, 0.14)',
      '--theme-secondary-text': '#f8fafc',
      '--theme-accent': '#38bdf8',
      '--theme-border': 'rgba(255, 255, 255, 0.22)',
      '--theme-border-width': '1px',
      '--theme-radius': '18px',
      '--theme-radius-pill': '999px',
      '--theme-shadow': '0 12px 40px rgba(8, 6, 20, 0.42)',
      '--theme-shadow-hover': '0 20px 54px rgba(167, 139, 250, 0.25)',
      '--theme-backdrop': 'blur(18px) saturate(160%)',
      '--theme-font-display': "var(--font-heading--family, 'Inter', system-ui, sans-serif)",
      '--theme-font-body': "var(--font-body--family, 'Inter', system-ui, sans-serif)",
      '--theme-space-section': 'clamp(3.25rem, 6.5vw, 5.75rem)',
      '--theme-space-card': 'clamp(1.15rem, 2.2vw, 1.9rem)'
    }
  },
  {
    id: 'neo-brutalist',
    name: 'Editorial Mono',
    tagline: 'Sharp Neo-Brutalist',
    swatches: ['#f4f4f0', '#ffffff', '#ff3e00', '#000000'],
    tokens: {
      '--theme-bg': '#f4f4f0',
      '--theme-bg-image': 'none',
      '--theme-surface': '#ffffff',
      '--theme-surface-alt': '#e5e5df',
      '--theme-text': '#000000',
      '--theme-text-muted': '#2e2e2c',
      '--theme-primary': '#000000',
      '--theme-primary-text': '#ffffff',
      '--theme-secondary': '#ff3e00',
      '--theme-secondary-text': '#ffffff',
      '--theme-accent': '#ff3e00',
      '--theme-border': '#000000',
      '--theme-border-width': '2px',
      '--theme-radius': '0px',
      '--theme-radius-pill': '0px',
      '--theme-shadow': '5px 5px 0px #000000',
      '--theme-shadow-hover': '8px 8px 0px #ff3e00',
      '--theme-backdrop': 'none',
      '--theme-font-display': "ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace",
      '--theme-font-body': "ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace",
      '--theme-space-section': 'clamp(2.75rem, 5.5vw, 5rem)',
      '--theme-space-card': 'clamp(1rem, 2vw, 1.5rem)'
    }
  }
];
