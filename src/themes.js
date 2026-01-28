/**
 * Theme Definitions
 * Define multiple theme variations for the design system
 */

export const themes = {
  light: {
    name: 'Light',
    colors: {
      primary: '#1a73e8',
      primaryHover: '#1557b0',
      primaryActive: '#0d47a1',
      secondary: '#5f6368',
      accent: '#ea4335',
      background: {
        primary: '#ffffff',
        secondary: '#f8f9fa',
        tertiary: '#f1f3f4',
      },
      text: {
        primary: '#202124',
        secondary: '#5f6368',
        tertiary: '#80868b',
      },
      border: {
        primary: '#dadce0',
        secondary: '#e8eaed',
      },
    },
  },
  dark: {
    name: 'Dark',
    colors: {
      primary: '#8ab4f8',
      primaryHover: '#aecbfa',
      primaryActive: '#c2d7fa',
      secondary: '#9aa0a6',
      accent: '#f28b82',
      background: {
        primary: '#202124',
        secondary: '#292a2d',
        tertiary: '#35363a',
      },
      text: {
        primary: '#e8eaed',
        secondary: '#9aa0a6',
        tertiary: '#5f6368',
      },
      border: {
        primary: '#5f6368',
        secondary: '#3c4043',
      },
    },
  },
  ocean: {
    name: 'Ocean',
    colors: {
      primary: '#0077be',
      primaryHover: '#005f99',
      primaryActive: '#004d7a',
      secondary: '#4a5568',
      accent: '#00b4d8',
      background: {
        primary: '#f0f9ff',
        secondary: '#e0f2fe',
        tertiary: '#bae6fd',
      },
      text: {
        primary: '#0c4a6e',
        secondary: '#075985',
        tertiary: '#0369a1',
      },
      border: {
        primary: '#7dd3fc',
        secondary: '#38bdf8',
      },
    },
  },
  sunset: {
    name: 'Sunset',
    colors: {
      primary: '#f59e0b',
      primaryHover: '#d97706',
      primaryActive: '#b45309',
      secondary: '#78716c',
      accent: '#dc2626',
      background: {
        primary: '#fffbeb',
        secondary: '#fef3c7',
        tertiary: '#fde68a',
      },
      text: {
        primary: '#78350f',
        secondary: '#92400e',
        tertiary: '#b45309',
      },
      border: {
        primary: '#fcd34d',
        secondary: '#fbbf24',
      },
    },
  },
  forest: {
    name: 'Forest',
    colors: {
      primary: '#059669',
      primaryHover: '#047857',
      primaryActive: '#065f46',
      secondary: '#6b7280',
      accent: '#10b981',
      background: {
        primary: '#f0fdf4',
        secondary: '#dcfce7',
        tertiary: '#bbf7d0',
      },
      text: {
        primary: '#064e3b',
        secondary: '#065f46',
        tertiary: '#047857',
      },
      border: {
        primary: '#86efac',
        secondary: '#4ade80',
      },
    },
  },
  purple: {
    name: 'Purple',
    colors: {
      primary: '#7c3aed',
      primaryHover: '#6d28d9',
      primaryActive: '#5b21b6',
      secondary: '#64748b',
      accent: '#a855f7',
      background: {
        primary: '#faf5ff',
        secondary: '#f3e8ff',
        tertiary: '#e9d5ff',
      },
      text: {
        primary: '#4c1d95',
        secondary: '#5b21b6',
        tertiary: '#6d28d9',
      },
      border: {
        primary: '#d8b4fe',
        secondary: '#c084fc',
      },
    },
  },
  slate: {
    name: 'Slate',
    colors: {
      primary: '#475569',
      primaryHover: '#334155',
      primaryActive: '#1e293b',
      secondary: '#64748b',
      accent: '#0ea5e9',
      background: {
        primary: '#f8fafc',
        secondary: '#f1f5f9',
        tertiary: '#e2e8f0',
      },
      text: {
        primary: '#0f172a',
        secondary: '#334155',
        tertiary: '#475569',
      },
      border: {
        primary: '#cbd5e1',
        secondary: '#94a3b8',
      },
    },
  },
  rose: {
    name: 'Rose',
    colors: {
      primary: '#e11d48',
      primaryHover: '#be123c',
      primaryActive: '#9f1239',
      secondary: '#71717a',
      accent: '#f43f5e',
      background: {
        primary: '#fff1f2',
        secondary: '#ffe4e6',
        tertiary: '#fecdd3',
      },
      text: {
        primary: '#881337',
        secondary: '#9f1239',
        tertiary: '#be123c',
      },
      border: {
        primary: '#fda4af',
        secondary: '#fb7185',
      },
    },
  },
};

export const defaultTheme = 'light';
