# Multi-Theme System

This package includes 8 pre-built themes that can be easily switched at runtime.

## Available Themes

1. **Light** (default) - Clean, bright interface
2. **Dark** - Easy on the eyes for low-light environments
3. **Ocean** - Cool blue tones inspired by the sea
4. **Sunset** - Warm amber and orange tones
5. **Forest** - Fresh green nature-inspired colors
6. **Purple** - Rich violet and lavender shades
7. **Slate** - Professional gray tones
8. **Rose** - Soft pink and red palette

## Usage

### Setting a Theme

```typescript
import { setTheme, initializeTheme } from '@rohan016-dev/design-tokens';

// Set a theme (persists to localStorage by default)
setTheme('ocean');
setTheme('sunset');
setTheme('forest');

// Set theme without persisting
setTheme('purple', false);
```

### Initialize Theme on App Load

```typescript
import { initializeTheme } from '@rohan016-dev/design-tokens';

// Initialize with saved theme, system preference, or fallback
initializeTheme('light'); // Uses 'light' as fallback

// In your app initialization (e.g., Next.js layout)
useEffect(() => {
  initializeTheme();
}, []);
```

### Get Current Theme

```typescript
import { getCurrentTheme } from '@rohan016-dev/design-tokens';

const currentTheme = getCurrentTheme(); // Returns: 'light', 'dark', etc.
```

### Listen to Theme Changes

```typescript
window.addEventListener('themechange', (event) => {
  console.log('Theme changed to:', event.detail.theme);
});
```

### Get All Themes

```typescript
import { getAllThemes, getThemeNames } from '@rohan016-dev/design-tokens';

// Get all theme definitions
const themes = getAllThemes();
console.log(themes.ocean.colors.primary); // '#0077be'

// Get list of theme names
const themeNames = getThemeNames();
// ['light', 'dark', 'ocean', 'sunset', 'forest', 'purple', 'slate', 'rose']
```

## React/Next.js Example

### Theme Switcher Component

```tsx
'use client';

import { useState, useEffect } from 'react';
import { setTheme, getCurrentTheme, getThemeNames } from '@rohan016-dev/design-tokens';

export function ThemeSwitcher() {
  const [currentTheme, setCurrentTheme] = useState('light');
  const themes = getThemeNames();

  useEffect(() => {
    setCurrentTheme(getCurrentTheme());
    
    // Listen for theme changes
    const handleThemeChange = (e: CustomEvent) => {
      setCurrentTheme(e.detail.theme);
    };
    
    window.addEventListener('themechange', handleThemeChange as EventListener);
    return () => {
      window.removeEventListener('themechange', handleThemeChange as EventListener);
    };
  }, []);

  const handleThemeChange = (themeName: string) => {
    setTheme(themeName);
  };

  return (
    <div className="flex gap-2">
      {themes.map((theme) => (
        <button
          key={theme}
          onClick={() => handleThemeChange(theme)}
          className={`
            px-md py-sm rounded-md transition-all capitalize
            ${currentTheme === theme 
              ? 'bg-primary text-text-inverse' 
              : 'bg-background-secondary text-text-primary hover:bg-background-tertiary'
            }
          `}
        >
          {theme}
        </button>
      ))}
    </div>
  );
}
```

### App Layout with Theme Initialization

```tsx
// app/layout.tsx
'use client';

import { useEffect } from 'react';
import { initializeTheme } from '@rohan016-dev/design-tokens';
import '@rohan016-dev/design-tokens/dist/global.css';

export default function RootLayout({ children }) {
  useEffect(() => {
    // Initialize theme on mount
    initializeTheme('light');
  }, []);

  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

### Theme Selector Dropdown

```tsx
'use client';

import { useState, useEffect } from 'react';
import { setTheme, getCurrentTheme, getAllThemes } from '@rohan016-dev/design-tokens';

export function ThemeSelector() {
  const [currentTheme, setCurrentTheme] = useState('light');
  const themes = getAllThemes();

  useEffect(() => {
    setCurrentTheme(getCurrentTheme());
  }, []);

  return (
    <select
      value={currentTheme}
      onChange={(e) => setTheme(e.target.value)}
      className="px-md py-sm border border-border-primary rounded-md bg-background-primary"
    >
      {Object.entries(themes).map(([key, theme]) => (
        <option key={key} value={key}>
          {theme.name}
        </option>
      ))}
    </select>
  );
}
```

### Visual Theme Picker with Previews

```tsx
'use client';

import { setTheme, getCurrentTheme, getAllThemes } from '@rohan016-dev/design-tokens';
import { useState, useEffect } from 'react';

export function ThemePicker() {
  const [currentTheme, setCurrentTheme] = useState('light');
  const themes = getAllThemes();

  useEffect(() => {
    setCurrentTheme(getCurrentTheme());
  }, []);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-md">
      {Object.entries(themes).map(([key, theme]) => (
        <button
          key={key}
          onClick={() => setTheme(key)}
          className={`
            p-md rounded-lg border-2 transition-all
            ${currentTheme === key 
              ? 'border-border-focus scale-105' 
              : 'border-border-primary hover:border-border-secondary'
            }
          `}
        >
          <div className="flex gap-xs mb-sm">
            <div 
              className="w-8 h-8 rounded"
              style={{ backgroundColor: theme.colors.primary }}
            />
            <div 
              className="w-8 h-8 rounded"
              style={{ backgroundColor: theme.colors.accent }}
            />
            <div 
              className="w-8 h-8 rounded"
              style={{ backgroundColor: theme.colors.background.primary }}
            />
          </div>
          <p className="text-sm font-medium capitalize">{theme.name}</p>
        </button>
      ))}
    </div>
  );
}
```

## Vanilla JavaScript Example

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <link rel="stylesheet" href="path/to/global.css">
</head>
<body>
  <select id="theme-selector">
    <option value="light">Light</option>
    <option value="dark">Dark</option>
    <option value="ocean">Ocean</option>
    <option value="sunset">Sunset</option>
    <option value="forest">Forest</option>
    <option value="purple">Purple</option>
    <option value="slate">Slate</option>
    <option value="rose">Rose</option>
  </select>

  <script type="module">
    import { setTheme, initializeTheme, getCurrentTheme } from '@rohan016-dev/design-tokens';

    // Initialize theme
    initializeTheme('light');

    // Setup theme selector
    const selector = document.getElementById('theme-selector');
    selector.value = getCurrentTheme();
    
    selector.addEventListener('change', (e) => {
      setTheme(e.target.value);
    });

    // Listen to theme changes
    window.addEventListener('themechange', (e) => {
      selector.value = e.detail.theme;
      console.log('Theme changed to:', e.detail.theme);
    });
  </script>
</body>
</html>
```

## Theme Persistence

Themes are automatically saved to `localStorage` and will persist across page reloads:

```typescript
// Theme is automatically saved
setTheme('ocean'); // Saves to localStorage

// Prevent saving (temporary theme change)
setTheme('sunset', false); // Does not save to localStorage

// On next page load, saved theme is restored
initializeTheme(); // Loads 'ocean' from localStorage
```

## System Theme Detection

The package automatically detects system dark mode preference:

```typescript
// If no saved theme, respects system preference
initializeTheme(); // Uses 'dark' if system is in dark mode

// Listens to system theme changes
// Automatically switches between light/dark when system preference changes
// (only if user hasn't manually selected a theme)
```

## HTML Attribute

All themes work by setting a `data-theme` attribute on the `<html>` element:

```html
<!-- Light theme -->
<html data-theme="light">

<!-- Ocean theme -->
<html data-theme="ocean">

<!-- Dark theme -->
<html data-theme="dark">
```

You can also set themes directly via HTML:

```html
<html data-theme="sunset">
  <!-- Your app content -->
</html>
```

## Creating Custom Themes

You can create custom themes by adding them to your project:

```typescript
import { setCSSVariable } from '@rohan016-dev/design-tokens';

function applyCustomTheme() {
  setCSSVariable('color-primary', '#ff6b6b');
  setCSSVariable('color-accent', '#4ecdc4');
  setCSSVariable('bg-primary', '#f7fff7');
  // ... set other variables
}
```

## Theme Structure

Each theme defines the following colors:

- **Primary colors**: `primary`, `primaryHover`, `primaryActive`
- **Secondary color**: `secondary`
- **Accent color**: `accent`
- **Background colors**: `background.primary`, `background.secondary`, `background.tertiary`
- **Text colors**: `text.primary`, `text.secondary`, `text.tertiary`
- **Border colors**: `border.primary`, `border.secondary`

All other design tokens (spacing, typography, shadows, etc.) remain consistent across themes.
