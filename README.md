# @rohan016-dev/design-tokens

Design tokens, Tailwind CSS configuration, and complete styling system for Toyota POC projects.

## 🎁 What's Included

This package includes **everything** you need for styling - no additional imports required:

- ✅ **Design Tokens** - Comprehensive CSS variables system
- ✅ **Tailwind CSS** - Full Tailwind utilities
- ✅ **Typography Plugin** - `@tailwindcss/typography` for prose styling
- ✅ **Animations** - `tailwindcss-animate` for smooth animations
- ✅ **Google Fonts** - Pre-loaded fonts (Inter, Poppins, DM Sans, Instrument Sans, Press Start 2P)
- ✅ **Dark Mode** - Built-in theme switching
- ✅ **Multiple Themes** - 6+ pre-configured themes
- ✅ **TypeScript** - Full type definitions

**One import, complete styling solution!**

## Installation

### For Private NPM Registry

```bash
# Install package
npm install @rohan016-dev/design-tokens
# or
pnpm add @rohan016-dev/design-tokens
# or
yarn add @rohan016-dev/design-tokens
```

### For Local Development (Workspace)

In your main workspace `package.json`:

```json
{
  "dependencies": {
    "@rohan016-dev/design-tokens": "workspace:*"
  }
}
```

## Usage

### 1. Import CSS (One Import - Everything Included!)

In your main application entry point:

```javascript
// JavaScript/TypeScript (Next.js, React, etc.)
import '@rohan016-dev/design-tokens/dist/global.css';
```

**That's it!** This single import includes:
- All design tokens
- Tailwind CSS utilities
- Typography plugin
- Animation utilities
- Google Fonts (Inter, Poppins, DM Sans, Instrument Sans, Press Start 2P)
- Dark mode support
- All theme variants

No need to import Tailwind CSS separately, no need to add fonts, no need for additional plugins!

### 2. Extend Your Tailwind Config

In your project's `tailwind.config.js`:

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [
    require('@rohan016-dev/design-tokens/tailwind.config.js')
  ],
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    // Add your paths here
  ],
  // Your custom overrides
  theme: {
    extend: {
      // Custom extensions
    },
  },
};
```

### 3. Use Design Tokens with Tailwind

```jsx
// Using Tailwind classes with design tokens - no additional setup needed!
<div className="bg-primary text-text-inverse p-md rounded-lg shadow-md">
  <h1 className="text-2xl font-bold mb-sm">Welcome</h1>
  <p className="text-secondary">This uses design tokens through Tailwind!</p>
</div>

// Use typography plugin for rich text
<article className="prose prose-lg">
  <h1>Article Title</h1>
  <p>Beautiful typography out of the box...</p>
</article>

// Use animations
<button className="animate-pulse bg-primary">
  Pulsing Button
</button>
```

### Available Google Fonts (Pre-loaded)

The package includes these fonts ready to use:

```jsx
// Inter (default sans-serif)
<p className="font-sans">Text in Inter</p>

// Poppins
<p className="font-['Poppins']">Text in Poppins</p>

// DM Sans
<p className="font-['DM_Sans']">Text in DM Sans</p>

// Instrument Sans
<p className="font-['Instrument_Sans']">Text in Instrument Sans</p>

// Press Start 2P (pixel/retro)
<p className="font-['Press_Start_2P']">Retro Pixel Text</p>
```

### Direct CSS Variables (Advanced)

```css
.my-component {
  color: var(--color-primary);
  padding: var(--spacing-md);
  font-size: var(--font-size-lg);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
}
```

### TypeScript Support

```typescript
import { getCSSVariable, setCSSVariable } from '@rohan016-dev/design-tokens';

// Get token value
const primaryColor = getCSSVariable('color-primary');

// Set token value dynamically
setCSSVariable('color-primary', '#ff0000');
```

## Available Tailwind Classes

### Colors
- `bg-primary`, `bg-secondary`, `bg-accent`
- `text-primary`, `text-secondary`, `text-tertiary`
- `border-primary`, `border-secondary`, `border-focus`
- `bg-success`, `bg-warning`, `bg-error`, `bg-info`

### Spacing (Padding & Margin)
- `p-xs`, `p-sm`, `p-md`, `p-lg`, `p-xl`, `p-2xl`, `p-3xl`
- `m-xs`, `m-sm`, `m-md`, `m-lg`, `m-xl`, `m-2xl`, `m-3xl`
- Plus all directional variants: `px-md`, `py-lg`, `mt-xl`, etc.

### Typography
- Font sizes: `text-xs`, `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl`, `text-3xl`, `text-4xl`, `text-5xl`
- Font weights: `font-normal`, `font-medium`, `font-semibold`, `font-bold`
- Font families: `font-sans`, `font-mono`

### Typography Plugin (prose)
```jsx
<article className="prose">
  <!-- Automatically styled content -->
</article>

// Variants: prose-sm, prose-lg, prose-xl, prose-2xl
// Dark mode: dark:prose-invert
```

### Animations (tailwindcss-animate)
- `animate-spin`, `animate-ping`, `animate-pulse`, `animate-bounce`
- `animate-fade-in`, `animate-fade-out`
- `animate-slide-in`, `animate-slide-out`
- And many more!

### Border Radius
- `rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-full`

### Shadows
- `shadow-sm`, `shadow-md`, `shadow-lg`, `shadow-xl`, `shadow-2xl`

### Transitions
- `duration-fast`, `duration-base`, `duration-slow`, `duration-slower`

### Z-Index
- `z-dropdown`, `z-sticky`, `z-fixed`, `z-modal-backdrop`, `z-modal`, `z-popover`, `z-tooltip`

## Available Token Categories

### Design Tokens (CSS Variables):

- **Colors**: Primary, secondary, accent, status colors, neutrals
- **Spacing**: xs, sm, md, lg, xl, 2xl, 3xl
- **Typography**: Font families, sizes, weights, line heights
- **Borders**: Radius variations
- **Shadows**: Elevation system
- **Transitions**: Duration and timing functions
- **Z-Index**: Layer management

## 🌙 Dark Mode Support

The tokens include dark mode variants. Enable by adding `data-theme="dark"`:

```html
<html data-theme="dark">
  <!-- Automatically switches to dark mode tokens -->
</html>
```

Or use Tailwind's dark mode class:

```html
<html class="dark">
  <!-- Dark mode enabled -->
</html>
```

## Examples

### Button Component

```jsx
<button className="bg-primary hover:bg-primary-hover text-text-inverse px-lg py-md rounded-md shadow-md transition-all duration-base">
  Click Me
</button>
```

### Card Component

```jsx
<div className="bg-background-elevated p-xl rounded-lg shadow-lg border border-border-primary">
  <h2 className="text-2xl font-bold text-text-primary mb-md">Card Title</h2>
  <p className="text-text-secondary">Card content goes here.</p>
</div>
```

### Form Input

```jsx
<input 
  className="w-full px-md py-sm text-base border border-border-primary rounded-md focus:outline-none focus:border-border-focus transition-colors duration-fast"
  placeholder="Enter text..."
/>
```

## Development

```bash
# Install dependencies
pnpm install

# Build CSS with Tailwind
pnpm run build

# Watch mode for development
pnpm run dev
```

## Publishing

```bash
# Build and publish to GitHub Packages
npm version patch
npm publish
```

## License

UNLICENSED - Private package


## Installation

### For Private NPM Registry

```bash
# Set up authentication
echo "@toyota-poc:registry=https://npm.pkg.github.com" >> .npmrc
echo "//npm.pkg.github.com/:_authToken=YOUR_TOKEN" >> .npmrc

# Install package
npm install @toyota-poc/design-tokens
# or
pnpm add @toyota-poc/design-tokens
# or
yarn add @toyota-poc/design-tokens
```

### For Local Development (Workspace)

In your main workspace `package.json`:

```json
{
  "dependencies": {
    "@toyota-poc/design-tokens": "workspace:*"
  }
}
```

## Usage

### Import CSS

In your main application entry point:

```javascript
// JavaScript/TypeScript
import '@toyota-poc/design-tokens/dist/global.css';
```

```css
/* CSS */
@import '@toyota-poc/design-tokens/dist/global.css';
```

### Use Design Tokens

```css
.my-component {
  color: var(--color-primary);
  padding: var(--spacing-md);
  font-size: var(--font-size-lg);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
}
```

### TypeScript Support

```typescript
import { getCSSVariable, setCSSVariable } from '@toyota-poc/design-tokens';

// Get token value
const primaryColor = getCSSVariable('color-primary');

// Set token value
setCSSVariable('color-primary', '#ff0000');
```

## Available Tokens

### Colors
- Primary, Secondary, Accent colors with hover/active states
- Success, Warning, Error, Info states
- Neutral grays (50-900)
- Background colors
- Text colors
- Border colors

### Spacing
- xs, sm, md, lg, xl, 2xl, 3xl

### Typography
- Font families (sans, mono)
- Font sizes (xs - 5xl)
- Font weights (normal, medium, semibold, bold)
- Line heights (tight, normal, relaxed)

### Border Radius
- none, sm, md, lg, xl, 2xl, full

### Shadows
- sm, md, lg, xl, 2xl

### Transitions
- Durations: fast, base, slow, slower
- Timing function

### Z-Index
- Layering hierarchy for dropdowns, modals, tooltips, etc.

## Dark Mode

Dark mode is automatically applied when `data-theme="dark"` is set on the root element:

```html
<html data-theme="dark">
  <!-- Your app -->
</html>
```

## Development

```bash
# Install dependencies
pnpm install

# Build CSS
pnpm run build

# Watch mode
pnpm run dev
```

## Publishing

```bash
# Build and publish
npm version patch
npm publish
```

## License

UNLICENSED - Private package
