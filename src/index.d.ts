/**
 * Design Tokens
 * Auto-generated TypeScript definitions for CSS variables
 */

export interface Theme {
  name: string;
  colors: {
    primary: string;
    primaryHover: string;
    primaryActive: string;
    secondary: string;
    accent: string;
    background: {
      primary: string;
      secondary: string;
      tertiary: string;
    };
    text: {
      primary: string;
      secondary: string;
      tertiary: string;
    };
    border: {
      primary: string;
      secondary: string;
    };
  };
}

export interface Themes {
  light: Theme;
  dark: Theme;
  ocean: Theme;
  sunset: Theme;
  forest: Theme;
  purple: Theme;
  slate: Theme;
  rose: Theme;
}

export type ThemeName = keyof Themes;

export interface DesignTokens {
  colors: {
    primary: string;
    primaryHover: string;
    primaryActive: string;
    secondary: string;
    secondaryHover: string;
    secondaryActive: string;
    accent: string;
    accentHover: string;
    accentActive: string;
    success: string;
    warning: string;
    error: string;
    info: string;
  };

  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    xxl: string;
    xxxl: string;
  };

  typography: {
    fontFamily: {
      sans: string;
      mono: string;
    };
    fontSize: {
      xs: string;
      sm: string;
      base: string;
      lg: string;
      xl: string;
      xxl: string;
      xxxl: string;
      xxxxl: string;
      xxxxxl: string;
    };
    fontWeight: {
      normal: number;
      medium: number;
      semibold: number;
      bold: number;
    };
    lineHeight: {
      tight: number;
      normal: number;
      relaxed: number;
    };
  };

  radius: {
    none: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    xxl: string;
    full: string;
  };

  shadows: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
    xxl: string;
  };

  transitions: {
    fast: string;
    base: string;
    slow: string;
    slower: string;
    timing: string;
  };

  zIndex: {
    dropdown: number;
    sticky: number;
    fixed: number;
    modalBackdrop: number;
    modal: number;
    popover: number;
    tooltip: number;
  };
}

export function getCSSVariable(token: string): string;
export function setCSSVariable(token: string, value: string, element?: HTMLElement): void;
export function getCurrentTheme(): ThemeName;
export function setTheme(themeName: ThemeName, persist?: boolean): void;
export function getSavedTheme(): ThemeName | null;
export function initializeTheme(fallbackTheme?: ThemeName): void;
export function getAllThemes(): Themes;
export function getThemeNames(): ThemeName[];

export const themes: Themes;
export const defaultTheme: ThemeName;
export const cssPath: string;
