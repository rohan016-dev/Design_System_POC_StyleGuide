# Design Tokens Package Setup Complete! 🎉

## Package Created: `@rohan016-dev/design-tokens`

Location: `c:\Users\RS001062198\Downloads\Toyota_POC\Design_POC_Styles`

### ✅ What's Been Created:

1. **Tailwind CSS + Design Token System** (`src/tokens.css`):
   - Color palette with light/dark mode
   - Spacing scale
   - Typography system
   - Border radius
   - Shadows
   - Transitions
   - Z-index layers

2. **Tailwind Configuration** (`tailwind.config.js`):
   - All design tokens mapped to Tailwind utilities
   - Ready to be used as a preset in other projects
   - Dark mode support via `data-theme="dark"` or `.dark` class

3. **Global CSS** (`src/global.css`):
   - Tailwind base, components, and utilities layers
   - CSS reset using Tailwind's @apply
   - Typography styles
   - Custom utility classes

4. **TypeScript Support**:
   - Helper functions to get/set CSS variables
   - Full type definitions

5. **Private Package Configuration**:
   - `.npmrc` configured for GitHub Packages (@rohan016-dev)
   - Scoped package: `@rohan016-dev/design-tokens`

6. **Built & Ready**: 
   - ✅ Tailwind CSS installed
   - ✅ CSS compiled to `dist/global.css`
   - ✅ Ready to use!

---

## 📦 To Link to Your Main Workspace (Toyota_POC):

### Step 1: Create pnpm-workspace.yaml in Toyota_POC root

Navigate to `c:\Users\RS001062198\Downloads\Toyota_POC` and create:

```yaml
packages:
  - 'Toyota_POC'
  - 'Design_POC_Styles'
```

### Step 2: Update Toyota_POC/package.json

Add the dependency:

```json
{
  "dependencies": {
    "@rohan016-dev/design-tokens": "workspace:*"
  }
}
```

### Step 3: Install workspace dependencies

```bash
cd c:\Users\RS001062198\Downloads\Toyota_POC
pnpm install
```

### Step 4: Configure Tailwind in Toyota_POC

Update `Toyota_POC/tailwind.config.ts` or `Toyota_POC/tailwind.config.js`:

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [
    require('@rohan016-dev/design-tokens/tailwind.config.js')
  ],
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Your custom theme extensions
    },
  },
};
```

### Step 5: Import CSS in your Next.js app

In `Toyota_POC/app/globals.css` or at the top of your existing global CSS:

```css
@import '@rohan016-dev/design-tokens/dist/global.css';
```

Or import in `Toyota_POC/app/layout.tsx`:

```typescript
import '@rohan016-dev/design-tokens/dist/global.css';
import './globals.css'; // Your existing styles
```

---

## 🎨 Using Design Tokens with Tailwind

### Example Components

#### Button
```jsx
<button className="bg-primary hover:bg-primary-hover text-text-inverse px-lg py-md rounded-md shadow-md transition-all duration-base">
  Primary Button
</button>
```

#### Card
```jsx
<div className="bg-background-elevated p-xl rounded-lg shadow-lg border border-border-primary">
  <h2 className="text-2xl font-bold text-text-primary mb-md">Card Title</h2>
  <p className="text-text-secondary">Card content goes here.</p>
</div>
```

#### Input
```jsx
<input 
  className="w-full px-md py-sm text-base border border-border-primary rounded-md focus:border-border-focus"
  placeholder="Enter text..."
/>
```

### Available Tailwind Classes

**Colors:**
- `bg-primary`, `bg-secondary`, `bg-accent`
- `text-primary`, `text-secondary`, `text-tertiary`
- `border-primary`, `border-focus`

**Spacing:**
- `p-xs`, `p-sm`, `p-md`, `p-lg`, `p-xl`, `p-2xl`, `p-3xl`
- `m-xs`, `m-sm`, `m-md`, `m-lg`, `m-xl`, `m-2xl`, `m-3xl`

**Typography:**
- `text-xs` through `text-5xl`
- `font-normal`, `font-medium`, `font-semibold`, `font-bold`

**Borders:**
- `rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-full`

**Shadows:**
- `shadow-sm`, `shadow-md`, `shadow-lg`, `shadow-xl`

---

## 🌙 Dark Mode Support

Enable dark mode in your root layout:

```tsx
// app/layout.tsx
export default function RootLayout({ children }) {
  return (
    <html data-theme="dark"> {/* or className="dark" */}
      <body>{children}</body>
    </html>
  )
}
```

Or toggle dynamically:

```tsx
const toggleDarkMode = () => {
  document.documentElement.setAttribute(
    'data-theme',
    isDark ? 'light' : 'dark'
  );
};
```

---

## 📝 CSS Variables (Advanced)

You can still use CSS variables directly:

```css
.custom-component {
  color: var(--color-primary);
  padding: var(--spacing-md);
  font-size: var(--font-size-lg);
}
```

Or with TypeScript:

```typescript
import { getCSSVariable, setCSSVariable } from '@rohan016-dev/design-tokens';

const primaryColor = getCSSVariable('color-primary');
setCSSVariable('color-primary', '#ff0000');
```

---

## 🔐 Publishing to GitHub Packages

The package is configured for GitHub Packages (@rohan016-dev):

```bash
# Version and publish
npm version patch
npm publish
```

---

## ✅ Next Steps:

1. Create pnpm-workspace.yaml in Toyota_POC root
2. Add dependency to Toyota_POC/package.json
3. Configure Tailwind to use the preset
4. Import CSS in your Next.js app
5. Start using Tailwind classes with design tokens!

## 🚀 Benefits:

- ✅ Type-safe design tokens
- ✅ Consistent styling across projects
- ✅ Dark mode support built-in
- ✅ Tailwind utility classes
- ✅ CSS variables for advanced customization
- ✅ Private package for team use


Location: `c:\Users\RS001062198\Downloads\Toyota_POC\Design_POC_Styles`

### ✅ What's Been Created:

1. **Package Structure**:
   - `package.json` - Private scoped package configuration
   - `src/tokens.css` - Design token definitions (colors, spacing, typography, etc.)
   - `src/global.css` - Global CSS with utilities
   - `src/index.js` - Helper functions (getCSSVariable, setCSSVariable)
   - `src/index.d.ts` - TypeScript definitions
   - `dist/` - Built CSS and types (ready to use)

2. **Configuration Files**:
   - `.npmrc` - Private registry configuration (GitHub Packages ready)
   - `postcss.config.js` - PostCSS build configuration
   - `tsconfig.json` - TypeScript configuration
   - `.gitignore` - Git ignore rules

3. **Build System**:
   - ✅ Dependencies installed
   - ✅ CSS compiled to `dist/global.css`
   - ✅ TypeScript types generated

---

## 📦 To Link to Your Main Workspace (Toyota_POC):

### Step 1: Create pnpm-workspace.yaml in Toyota_POC root

Navigate to `c:\Users\RS001062198\Downloads\Toyota_POC` and create:

```yaml
packages:
  - 'Toyota_POC'
  - 'Design_POC_Styles'
```

### Step 2: Update Toyota_POC/package.json

Add the dependency:

```json
{
  "dependencies": {
    "@toyota-poc/design-tokens": "workspace:*"
  }
}
```

### Step 3: Install workspace dependencies

```bash
cd c:\Users\RS001062198\Downloads\Toyota_POC
pnpm install
```

### Step 4: Import CSS in your Next.js app

In `Toyota_POC/app/layout.tsx`, add:

```typescript
import '@toyota-poc/design-tokens/dist/global.css';
```

Or in `Toyota_POC/app/globals.css`:

```css
@import '@toyota-poc/design-tokens/dist/global.css';
```

---

## 🎨 Using Design Tokens

### In CSS/Tailwind:

```css
.my-component {
  color: var(--color-primary);
  padding: var(--spacing-md);
  font-size: var(--font-size-lg);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
  transition: all var(--transition-base) var(--transition-timing);
}
```

### With TypeScript:

```typescript
import { getCSSVariable, setCSSVariable } from '@toyota-poc/design-tokens';

// Get current primary color
const primary = getCSSVariable('color-primary');

// Dynamically change a token
setCSSVariable('color-primary', '#1a73e8');
```

---

## 🌙 Dark Mode Support

The tokens include dark mode variants. Enable by adding `data-theme="dark"`:

```html
<html data-theme="dark">
  <!-- Automatically switches to dark mode tokens -->
</html>
```

---

## 📝 Available Token Categories:

- **Colors**: Primary, secondary, accent, status colors, neutrals
- **Spacing**: xs, sm, md, lg, xl, 2xl, 3xl
- **Typography**: Font families, sizes, weights, line heights
- **Borders**: Radius variations
- **Shadows**: Elevation system
- **Transitions**: Duration and timing functions
- **Z-Index**: Layer management

---

## 🔐 Publishing to Private Registry

When ready to publish to a private npm registry:

1. Set your NPM_TOKEN environment variable
2. Run: `pnpm publish`

For GitHub Packages, the `.npmrc` is already configured!

---

## Next Steps:

1. ✅ Create pnpm-workspace.yaml in Toyota_POC root
2. ✅ Add dependency to Toyota_POC/package.json
3. ✅ Run `pnpm install` in Toyota_POC root
4. ✅ Import CSS in your Next.js layout
5. ✅ Start using design tokens!
