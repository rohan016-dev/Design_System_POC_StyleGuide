# Tailwind + Design Tokens Quick Reference

## 🎨 Using Design Tokens with Tailwind

This package provides design tokens as both Tailwind utilities and CSS variables.

### Setup Complete ✅

- Tailwind CSS configured with design tokens
- All tokens available as Tailwind classes
- CSS compiled and ready to use
- Dark mode support built-in

---

## 📚 Quick Reference

### Colors

#### Background Colors
```jsx
<div className="bg-primary">Primary background</div>
<div className="bg-secondary">Secondary background</div>
<div className="bg-accent">Accent background</div>

// Background states
<div className="bg-background-primary">Main background</div>
<div className="bg-background-secondary">Secondary background</div>
<div className="bg-background-tertiary">Tertiary background</div>

// Status colors
<div className="bg-success">Success</div>
<div className="bg-warning">Warning</div>
<div className="bg-error">Error</div>
<div className="bg-info">Info</div>
```

#### Text Colors
```jsx
<p className="text-text-primary">Primary text</p>
<p className="text-text-secondary">Secondary text</p>
<p className="text-text-tertiary">Tertiary text</p>
<p className="text-text-link">Link text</p>
```

#### Border Colors
```jsx
<div className="border border-border-primary">Default border</div>
<input className="border border-border-focus">Focused border</input>
<div className="border border-border-error">Error border</div>
```

### Spacing

#### Padding
```jsx
<div className="p-xs">Extra small padding</div>
<div className="p-sm">Small padding</div>
<div className="p-md">Medium padding (default)</div>
<div className="p-lg">Large padding</div>
<div className="p-xl">Extra large padding</div>
<div className="p-2xl">2X large padding</div>

// Directional
<div className="px-md py-lg">Horizontal medium, Vertical large</div>
<div className="pt-xl pb-sm">Top XL, Bottom small</div>
```

#### Margin
```jsx
<div className="m-xs">Extra small margin</div>
<div className="m-sm">Small margin</div>
<div className="m-md">Medium margin</div>
<div className="m-lg">Large margin</div>

// Directional
<div className="mx-auto">Centered horizontally</div>
<div className="mt-2xl mb-lg">Top 2XL, Bottom large</div>
```

### Typography

#### Font Sizes
```jsx
<p className="text-xs">Extra small (12px)</p>
<p className="text-sm">Small (14px)</p>
<p className="text-base">Base (16px)</p>
<p className="text-lg">Large (18px)</p>
<p className="text-xl">Extra large (20px)</p>
<p className="text-2xl">2X large (24px)</p>
<p className="text-3xl">3X large (30px)</p>
<p className="text-4xl">4X large (36px)</p>
<p className="text-5xl">5X large (48px)</p>
```

#### Font Weights
```jsx
<p className="font-normal">Normal (400)</p>
<p className="font-medium">Medium (500)</p>
<p className="font-semibold">Semibold (600)</p>
<p className="font-bold">Bold (700)</p>
```

#### Font Families
```jsx
<p className="font-sans">Sans-serif font</p>
<code className="font-mono">Monospace font</code>
```

### Border Radius
```jsx
<div className="rounded-sm">Small radius</div>
<div className="rounded-md">Medium radius</div>
<div className="rounded-lg">Large radius</div>
<div className="rounded-xl">XL radius</div>
<div className="rounded-2xl">2XL radius</div>
<div className="rounded-full">Fully rounded (pill/circle)</div>

// Per corner
<div className="rounded-tl-lg rounded-br-lg">Top-left and bottom-right large</div>
```

### Shadows
```jsx
<div className="shadow-sm">Small shadow</div>
<div className="shadow-md">Medium shadow</div>
<div className="shadow-lg">Large shadow</div>
<div className="shadow-xl">XL shadow</div>
<div className="shadow-2xl">2XL shadow</div>
```

### Transitions
```jsx
<button className="transition-all duration-fast">Fast transition (150ms)</button>
<button className="transition-all duration-base">Base transition (250ms)</button>
<button className="transition-all duration-slow">Slow transition (350ms)</button>
<button className="transition-colors duration-base">Smooth color change</button>
```

### Z-Index
```jsx
<div className="z-dropdown">Dropdown layer (1000)</div>
<div className="z-sticky">Sticky layer (1020)</div>
<div className="z-modal">Modal layer (1050)</div>
<div className="z-tooltip">Tooltip layer (1070)</div>
```

---

## 🎯 Common Patterns

### Button Component
```jsx
<button className="
  bg-primary 
  hover:bg-primary-hover 
  active:bg-primary-active
  text-text-inverse 
  px-lg 
  py-md 
  rounded-md 
  shadow-md 
  transition-all 
  duration-base
  font-medium
">
  Click Me
</button>
```

### Card Component
```jsx
<div className="
  bg-background-elevated 
  p-xl 
  rounded-lg 
  shadow-lg 
  border 
  border-border-primary
  hover:shadow-xl
  transition-shadow
  duration-base
">
  <h2 className="text-2xl font-bold text-text-primary mb-md">
    Card Title
  </h2>
  <p className="text-text-secondary leading-relaxed">
    Card content goes here with proper spacing and colors.
  </p>
</div>
```

### Input Field
```jsx
<input 
  className="
    w-full 
    px-md 
    py-sm 
    text-base 
    border 
    border-border-primary 
    rounded-md 
    focus:outline-none 
    focus:border-border-focus 
    focus:ring-2 
    focus:ring-border-focus 
    focus:ring-opacity-20
    transition-colors 
    duration-fast
    placeholder:text-text-tertiary
  "
  placeholder="Enter text..."
/>
```

### Alert/Toast
```jsx
// Success
<div className="bg-success text-white p-md rounded-md shadow-lg">
  Success message!
</div>

// Error
<div className="bg-error text-white p-md rounded-md shadow-lg">
  Error message!
</div>

// Warning
<div className="bg-warning text-gray-900 p-md rounded-md shadow-lg">
  Warning message!
</div>
```

### Modal Overlay
```jsx
<div className="fixed inset-0 bg-background-overlay z-modal-backdrop flex items-center justify-center">
  <div className="bg-background-elevated p-2xl rounded-xl shadow-2xl z-modal max-w-2xl">
    <h2 className="text-3xl font-bold mb-lg">Modal Title</h2>
    <p className="text-text-secondary mb-xl">Modal content...</p>
    <button className="bg-primary text-text-inverse px-xl py-md rounded-md">
      Close
    </button>
  </div>
</div>
```

---

## 🌙 Dark Mode

Add to root element:
```jsx
<html data-theme="dark">
  {/* or */}
  <html className="dark">
```

Toggle with JavaScript:
```javascript
document.documentElement.setAttribute('data-theme', 'dark');
// or
document.documentElement.classList.add('dark');
```

---

## 🔧 Direct CSS Variables (When Needed)

```css
.custom-element {
  background: var(--color-primary);
  padding: var(--spacing-md);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
}
```

---

## 📖 Full Documentation

See README.md for complete documentation and integration guide.
