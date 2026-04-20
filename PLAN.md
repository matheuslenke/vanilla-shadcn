# vanilla-shadcn: shadcn/ui Components with vanilla-extract + Base UI

## Context

shadcn/ui is the most popular React component library, but it's tightly coupled to Tailwind CSS and Radix UI. This project creates an alternative: same component API and accessibility, but built on **Base UI** (`@base-ui/react`) for headless primitives and **vanilla-extract** for zero-runtime, type-safe styling. No such port exists in the ecosystem.

### Why Base UI over Radix?

- **Single package**: `@base-ui/react` — no per-component installs
- **Better form controls**: Built-in Combobox, Autocomplete, NumberField, Meter
- **Same creators**: Built by the Radix, Floating UI, and Material UI teams
- **Cleaner API**: Slots/render props instead of `asChild`; data attributes for state (`[data-checked]`, `[data-disabled]`, `[data-open]`)
- **v1.0 stable** since December 2025

---

## Phase 0: Project Scaffolding

### 0.1 Initialize Project

```bash
npm create vite@latest . -- --template react-ts
```

### 0.2 Install Core Dependencies

```bash
# vanilla-extract
npm install @vanilla-extract/css @vanilla-extract/recipes @vanilla-extract/dynamic
npm install -D @vanilla-extract/vite-plugin

# Base UI (single package)
npm install @base-ui/react

# Utilities
npm install clsx

# Additional component deps (install as needed per tier)
npm install embla-carousel-react react-day-picker react-resizable-panels input-otp recharts react-hook-form @hookform/resolvers zod
```

> **Note**: Base UI has built-in Toast, Drawer, Menu, Combobox — no need for `sonner`, `vaul`, or `cmdk`.

### 0.3 Configure Vite

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin'

export default defineConfig({
  plugins: [react(), vanillaExtractPlugin()],
  resolve: {
    alias: { '@': '/src' }
  }
})
```

### 0.4 Directory Structure

Every component gets its own folder with both files.

```
src/
├── components/
│   └── ui/
│       ├── button/
│       │   ├── button.tsx
│       │   └── button.css.ts
│       ├── dialog/
│       │   ├── dialog.tsx
│       │   └── dialog.css.ts
│       ├── card/
│       │   ├── card.tsx
│       │   └── card.css.ts
│       └── ... (one folder per component)
├── styles/
│   ├── theme.css.ts        # Theme contract + light/dark themes
│   ├── keyframes.css.ts    # Shared animations
│   └── helpers.css.ts      # Focus ring, sr-only, disabled patterns
├── lib/
│   └── utils.ts            # cn() utility (clsx wrapper)
├── App.tsx                  # Demo/showcase app
└── main.tsx
```

---

## Phase 1: Theme System

### 1.1 Theme Contract

Map ALL shadcn CSS custom properties to a vanilla-extract theme contract. shadcn v4 uses oklch colors.

**File: `src/styles/theme.css.ts`**

```ts
import { createThemeContract, createTheme } from '@vanilla-extract/css'

export const vars = createThemeContract({
  color: {
    background: null,
    foreground: null,
    card: null,
    cardForeground: null,
    popover: null,
    popoverForeground: null,
    primary: null,
    primaryForeground: null,
    secondary: null,
    secondaryForeground: null,
    muted: null,
    mutedForeground: null,
    accent: null,
    accentForeground: null,
    destructive: null,
    destructiveForeground: null,
    border: null,
    input: null,
    ring: null,
    // Chart colors
    chart1: null,
    chart2: null,
    chart3: null,
    chart4: null,
    chart5: null,
    // Sidebar colors
    sidebarBackground: null,
    sidebarForeground: null,
    sidebarPrimary: null,
    sidebarPrimaryForeground: null,
    sidebarAccent: null,
    sidebarAccentForeground: null,
    sidebarBorder: null,
    sidebarRing: null,
  },
  radius: null,
})
```

### 1.2 Light Theme

```ts
export const lightTheme = createTheme(vars, {
  color: {
    background: 'oklch(1 0 0)',
    foreground: 'oklch(0.145 0 0)',
    card: 'oklch(1 0 0)',
    cardForeground: 'oklch(0.145 0 0)',
    popover: 'oklch(1 0 0)',
    popoverForeground: 'oklch(0.145 0 0)',
    primary: 'oklch(0.205 0 0)',
    primaryForeground: 'oklch(0.985 0 0)',
    secondary: 'oklch(0.97 0 0)',
    secondaryForeground: 'oklch(0.205 0 0)',
    muted: 'oklch(0.97 0 0)',
    mutedForeground: 'oklch(0.556 0 0)',
    accent: 'oklch(0.97 0 0)',
    accentForeground: 'oklch(0.205 0 0)',
    destructive: 'oklch(0.577 0.245 27.325)',
    destructiveForeground: 'oklch(0.577 0.245 27.325)',
    border: 'oklch(0.922 0 0)',
    input: 'oklch(0.922 0 0)',
    ring: 'oklch(0.708 0 0)',
    chart1: 'oklch(0.646 0.222 41.116)',
    chart2: 'oklch(0.6 0.118 184.704)',
    chart3: 'oklch(0.398 0.07 227.392)',
    chart4: 'oklch(0.828 0.189 84.429)',
    chart5: 'oklch(0.769 0.188 70.08)',
    sidebarBackground: 'oklch(0.985 0 0)',
    sidebarForeground: 'oklch(0.145 0 0)',
    sidebarPrimary: 'oklch(0.205 0 0)',
    sidebarPrimaryForeground: 'oklch(0.985 0 0)',
    sidebarAccent: 'oklch(0.97 0 0)',
    sidebarAccentForeground: 'oklch(0.205 0 0)',
    sidebarBorder: 'oklch(0.922 0 0)',
    sidebarRing: 'oklch(0.708 0 0)',
  },
  radius: '0.625rem',
})
```

### 1.3 Dark Theme

```ts
export const darkTheme = createTheme(vars, {
  color: {
    background: 'oklch(0.145 0 0)',
    foreground: 'oklch(0.985 0 0)',
    card: 'oklch(0.145 0 0)',
    cardForeground: 'oklch(0.985 0 0)',
    popover: 'oklch(0.145 0 0)',
    popoverForeground: 'oklch(0.985 0 0)',
    primary: 'oklch(0.985 0 0)',
    primaryForeground: 'oklch(0.205 0 0)',
    secondary: 'oklch(0.269 0 0)',
    secondaryForeground: 'oklch(0.985 0 0)',
    muted: 'oklch(0.269 0 0)',
    mutedForeground: 'oklch(0.708 0 0)',
    accent: 'oklch(0.269 0 0)',
    accentForeground: 'oklch(0.985 0 0)',
    destructive: 'oklch(0.396 0.141 25.723)',
    destructiveForeground: 'oklch(0.637 0.237 25.331)',
    border: 'oklch(0.269 0 0)',
    input: 'oklch(0.269 0 0)',
    ring: 'oklch(0.439 0 0)',
    chart1: 'oklch(0.488 0.243 264.376)',
    chart2: 'oklch(0.696 0.17 162.48)',
    chart3: 'oklch(0.769 0.188 70.08)',
    chart4: 'oklch(0.627 0.265 303.9)',
    chart5: 'oklch(0.645 0.246 16.439)',
    sidebarBackground: 'oklch(0.17 0 0)',
    sidebarForeground: 'oklch(0.985 0 0)',
    sidebarPrimary: 'oklch(0.488 0.243 264.376)',
    sidebarPrimaryForeground: 'oklch(0.985 0 0)',
    sidebarAccent: 'oklch(0.269 0 0)',
    sidebarAccentForeground: 'oklch(0.985 0 0)',
    sidebarBorder: 'oklch(0.269 0 0)',
    sidebarRing: 'oklch(0.439 0 0)',
  },
  radius: '0.625rem',
})
```

### 1.4 Shared Keyframes

**File: `src/styles/keyframes.css.ts`**

```ts
import { keyframes } from '@vanilla-extract/css'

export const accordionDown = keyframes({
  from: { height: '0' },
  to: { height: 'var(--base-ui-collapsible-panel-height)' },
})

export const accordionUp = keyframes({
  from: { height: 'var(--base-ui-collapsible-panel-height)' },
  to: { height: '0' },
})

export const fadeIn = keyframes({
  from: { opacity: '0' },
  to: { opacity: '1' },
})

export const fadeOut = keyframes({
  from: { opacity: '1' },
  to: { opacity: '0' },
})

export const slideInFromTop = keyframes({
  from: { transform: 'translateY(-100%)' },
  to: { transform: 'translateY(0)' },
})

export const slideInFromBottom = keyframes({
  from: { transform: 'translateY(100%)' },
  to: { transform: 'translateY(0)' },
})

export const slideInFromLeft = keyframes({
  from: { transform: 'translateX(-100%)' },
  to: { transform: 'translateX(0)' },
})

export const slideInFromRight = keyframes({
  from: { transform: 'translateX(100%)' },
  to: { transform: 'translateX(0)' },
})

export const spin = keyframes({
  from: { transform: 'rotate(0deg)' },
  to: { transform: 'rotate(360deg)' },
})

export const pulse = keyframes({
  '0%, 100%': { opacity: '1' },
  '50%': { opacity: '0.5' },
})
```

### 1.5 Shared Helpers

**File: `src/styles/helpers.css.ts`**

```ts
import { style } from '@vanilla-extract/css'
import { vars } from './theme.css'

export const focusRing = style({
  outline: 'none',
  selectors: {
    '&:focus-visible': {
      outline: '2px solid',
      outlineColor: vars.color.ring,
      outlineOffset: '2px',
    },
  },
})

export const srOnly = style({
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0,0,0,0)',
  whiteSpace: 'nowrap',
  borderWidth: 0,
})

export const disabled = style({
  pointerEvents: 'none',
  opacity: 0.5,
})
```

### 1.6 Utility Function

**File: `src/lib/utils.ts`**

```ts
import clsx, { type ClassValue } from 'clsx'

// No tailwind-merge needed — vanilla-extract classes don't conflict
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}
```

---

## Phase 2: Component Porting

### Base UI ↔ Radix Mapping

Components where Base UI replaces both Radix and third-party libraries:

| shadcn (Radix/3rd-party) | Base UI Equivalent | Notes |
|---------------------------|--------------------|-------|
| `@radix-ui/react-dialog` | `Dialog` from `@base-ui/react` | Same compound pattern |
| `@radix-ui/react-alert-dialog` | `AlertDialog` | Direct replacement |
| `@radix-ui/react-popover` | `Popover` | Direct replacement |
| `@radix-ui/react-tooltip` | `Tooltip` | Direct replacement |
| `@radix-ui/react-hover-card` | `PreviewCard` | Renamed |
| `@radix-ui/react-dropdown-menu` | `Menu` | Renamed |
| `@radix-ui/react-context-menu` | `ContextMenu` | Direct replacement |
| `@radix-ui/react-menubar` | `Menubar` | Direct replacement |
| `@radix-ui/react-navigation-menu` | `NavigationMenu` | Direct replacement |
| `@radix-ui/react-accordion` | `Accordion` | Direct replacement |
| `@radix-ui/react-collapsible` | `Collapsible` | Direct replacement |
| `@radix-ui/react-tabs` | `Tabs` | Direct replacement |
| `@radix-ui/react-select` | `Select` | Direct replacement |
| `@radix-ui/react-checkbox` | `Checkbox` | Direct replacement |
| `@radix-ui/react-radio-group` | `Radio` | Renamed |
| `@radix-ui/react-switch` | `Switch` | Direct replacement |
| `@radix-ui/react-slider` | `Slider` | Direct replacement |
| `@radix-ui/react-progress` | `Progress` | Direct replacement |
| `@radix-ui/react-scroll-area` | `ScrollArea` | Direct replacement |
| `@radix-ui/react-toggle` | `Toggle` | Direct replacement |
| `@radix-ui/react-toggle-group` | `ToggleGroup` | Direct replacement |
| `@radix-ui/react-separator` | `Separator` | Direct replacement |
| `vaul` (Drawer) | `Drawer` | **Built-in, no extra dep** |
| `sonner` (Toast) | `Toast` | **Built-in, no extra dep** |
| `cmdk` (Command) | `Combobox` | **Built-in, no extra dep** |
| — | `Field` / `Fieldset` | **New**: form field wrapper |
| — | `NumberField` | **New**: numeric input |
| — | `Meter` | **New**: meter display |
| — | `Avatar` | **New**: built-in avatar |

### Base UI API Differences

Base UI uses **data attributes** for state instead of Radix's `data-state`:

| Radix | Base UI |
|-------|---------|
| `data-state="open"` | `[data-open]` |
| `data-state="closed"` | `:not([data-open])` |
| `data-state="checked"` | `[data-checked]` |
| `data-state="unchecked"` | `:not([data-checked])` |
| `data-disabled` | `[data-disabled]` |
| `asChild` prop + `Slot` | `render` prop |

### Translation Guide: Tailwind → vanilla-extract

| Tailwind | vanilla-extract |
|----------|----------------|
| `className="flex items-center gap-2"` | `style({ display: 'flex', alignItems: 'center', gap: '0.5rem' })` |
| `hover:bg-accent` | `selectors: { '&:hover': { background: vars.color.accent } }` |
| `data-[state=open]:animate-in` | `selectors: { '&[data-open]': { animation: ... } }` |
| `dark:bg-input/30` | Use `darkTheme` class selector or opacity calc |
| `focus-visible:ring-2` | `selectors: { '&:focus-visible': { ... } }` |
| `disabled:opacity-50` | `selectors: { '&:disabled, &[data-disabled]': { opacity: 0.5 } }` |
| `cva(base, { variants })` | `recipe({ base, variants })` |
| `cn(class1, class2)` | `cn(style1, style2)` (same, but with VE class names) |

### Tier 1: Simple Components (Foundation Validation)

Port these first to validate the theme + build pipeline works end-to-end.

| # | Component | Files | Base UI Primitive | Key Patterns |
|---|-----------|-------|-------------------|--------------|
| 1 | **Separator** | `separator/separator.{tsx,css.ts}` | `Separator` | `style()` only, `vars.color.border` |
| 2 | **Label** | `label/label.{tsx,css.ts}` | `Field.Label` | `style()`, disabled state |
| 3 | **Skeleton** | `skeleton/skeleton.{tsx,css.ts}` | None (plain div) | `style()` + `pulse` keyframe |
| 4 | **Input** | `input/input.{tsx,css.ts}` | `Input` | `style()`, focus ring, placeholder |
| 5 | **Textarea** | `textarea/textarea.{tsx,css.ts}` | None (plain textarea) | Same as Input, with resize |
| 6 | **Aspect Ratio** | `aspect-ratio/aspect-ratio.{tsx,css.ts}` | None (CSS only) | CSS `aspect-ratio` property |
| 7 | **Scroll Area** | `scroll-area/scroll-area.{tsx,css.ts}` | `ScrollArea` | Scrollbar styling, data attributes |
| 8 | **Progress** | `progress/progress.{tsx,css.ts}` | `Progress` | Indicator bar, track/value |
| 9 | **Slider** | `slider/slider.{tsx,css.ts}` | `Slider` | Track/range/thumb styles |
| 10 | **Collapsible** | `collapsible/collapsible.{tsx,css.ts}` | `Collapsible` | Minimal styles |

### Tier 2: Variant Components (Recipe Validation)

Validate `recipe()` works as a CVA replacement.

| # | Component | Files | Base UI Primitive | Key Patterns |
|---|-----------|-------|-------------------|--------------|
| 11 | **Button** | `button/button.{tsx,css.ts}` | None (plain button) | `recipe()` with variant + size, `render` prop |
| 12 | **Badge** | `badge/badge.{tsx,css.ts}` | None (plain span) | `recipe()` with variant |
| 13 | **Alert** | `alert/alert.{tsx,css.ts}` | None (plain div) | `recipe()` with variant, sub-components |
| 14 | **Toggle** | `toggle/toggle.{tsx,css.ts}` | `Toggle` | `recipe()` with variant + size |
| 15 | **Toggle Group** | `toggle-group/toggle-group.{tsx,css.ts}` | `ToggleGroup` | Group styling |
| 16 | **Switch** | `switch/switch.{tsx,css.ts}` | `Switch` | `[data-checked]` states |
| 17 | **Checkbox** | `checkbox/checkbox.{tsx,css.ts}` | `Checkbox` | Check indicator, `[data-checked]` |
| 18 | **Radio Group** | `radio-group/radio-group.{tsx,css.ts}` | `Radio` | Dot indicator, group layout |
| 19 | **Pagination** | `pagination/pagination.{tsx,css.ts}` | None (custom) | Uses buttonRecipe references |

### Tier 3: Compound Components (Multi-Part Validation)

Components with multiple sub-parts, overlays, or animations.

| # | Component | Files | Base UI Primitive | Key Patterns |
|---|-----------|-------|-------------------|--------------|
| 20 | **Card** | `card/card.{tsx,css.ts}` | None (plain divs) | Multiple sub-components |
| 21 | **Table** | `table/table.{tsx,css.ts}` | None (plain table) | Responsive overflow |
| 22 | **Tabs** | `tabs/tabs.{tsx,css.ts}` | `Tabs` | Active indicators |
| 23 | **Accordion** | `accordion/accordion.{tsx,css.ts}` | `Accordion` | Slide animations |
| 24 | **Breadcrumb** | `breadcrumb/breadcrumb.{tsx,css.ts}` | None (plain nav) | Separator sub-component |
| 25 | **Dialog** | `dialog/dialog.{tsx,css.ts}` | `Dialog` | Overlay, enter/exit animations |
| 26 | **Sheet** | `sheet/sheet.{tsx,css.ts}` | `Dialog` | Directional slide, `recipe()` for side |
| 27 | **Alert Dialog** | `alert-dialog/alert-dialog.{tsx,css.ts}` | `AlertDialog` | Same as Dialog |
| 28 | **Popover** | `popover/popover.{tsx,css.ts}` | `Popover` | Positioning, data-side |
| 29 | **Tooltip** | `tooltip/tooltip.{tsx,css.ts}` | `Tooltip` | Enter/exit animations |
| 30 | **Preview Card** | `preview-card/preview-card.{tsx,css.ts}` | `PreviewCard` | Similar to Popover |
| 31 | **Dropdown Menu** | `dropdown-menu/dropdown-menu.{tsx,css.ts}` | `Menu` | Sub-menus, separators, shortcuts |
| 32 | **Context Menu** | `context-menu/context-menu.{tsx,css.ts}` | `ContextMenu` | Same as Menu |
| 33 | **Menubar** | `menubar/menubar.{tsx,css.ts}` | `Menubar` | Horizontal bar variant |
| 34 | **Select** | `select/select.{tsx,css.ts}` | `Select` | Listbox, scroll buttons |
| 35 | **Drawer** | `drawer/drawer.{tsx,css.ts}` | `Drawer` | **Built-in** — no vaul needed |
| 36 | **Toast** | `toast/toast.{tsx,css.ts}` | `Toast` | **Built-in** — no sonner needed |

### Tier 4: Complex Components (Advanced Patterns)

| # | Component | Files | Base UI / 3rd Party | Key Patterns |
|---|-----------|-------|---------------------|--------------|
| 37 | **Command** | `command/command.{tsx,css.ts}` | `Combobox` | **Built-in** — no cmdk needed |
| 38 | **Navigation Menu** | `navigation-menu/navigation-menu.{tsx,css.ts}` | `NavigationMenu` | Viewport, indicator |
| 39 | **Calendar** | `calendar/calendar.{tsx,css.ts}` | react-day-picker | `globalStyle()` for library classes |
| 40 | **Date Picker** | `date-picker/date-picker.{tsx,css.ts}` | Calendar + Popover | Composition |
| 41 | **Carousel** | `carousel/carousel.{tsx,css.ts}` | embla-carousel-react | Prev/next controls |
| 42 | **Resizable** | `resizable/resizable.{tsx,css.ts}` | react-resizable-panels | Handle styling |
| 43 | **Input OTP** | `input-otp/input-otp.{tsx,css.ts}` | input-otp | Slot styling |
| 44 | **Form** | `form/form.{tsx,css.ts}` | `Field` + `Fieldset` + react-hook-form | Context-based styling |
| 45 | **Data Table** | `data-table/data-table.{tsx,css.ts}` | @tanstack/react-table | Table integration |
| 46 | **Sidebar** | `sidebar/sidebar.{tsx,css.ts}` | `Collapsible` + custom | Many sub-components |
| 47 | **Chart** | `chart/chart.{tsx,css.ts}` | recharts | `globalStyle()` for SVG |
| 48 | **Combobox** | `combobox/combobox.{tsx,css.ts}` | `Combobox` + `Popover` | Composition |
| 49 | **Number Field** | `number-field/number-field.{tsx,css.ts}` | `NumberField` | **New** — not in shadcn |
| 50 | **Meter** | `meter/meter.{tsx,css.ts}` | `Meter` | **New** — not in shadcn |
| 51 | **Avatar** | `avatar/avatar.{tsx,css.ts}` | `Avatar` | **Built-in** — no Radix needed |

---

## Phase 3: Per-Component Porting Process

For each component, follow this workflow:

1. **Create the folder**: `src/components/ui/<component-name>/`
2. **Reference the shadcn original** from GitHub (`packages/shadcn/src/registry/default/ui/`)
3. **Create `<component>.css.ts`**: Translate all Tailwind classes to vanilla-extract styles
   - Map color tokens to `vars.color.*`
   - Map spacing/sizing to explicit CSS values
   - Map Radix `data-state` selectors to Base UI `[data-*]` attributes
   - Use `recipe()` for components with variants
4. **Create `<component>.tsx`**: Adapt the shadcn component:
   - Replace Radix imports → Base UI imports (`import { Dialog } from '@base-ui/react'`)
   - Replace `asChild` + `Slot` pattern → Base UI `render` prop
   - Replace inline Tailwind `className` strings → imported VE style references
   - Replace `cva()` calls → `recipe()` from `.css.ts`
5. **Test** in the demo app
6. **Verify** visual parity with the original shadcn component

### Example: Button Component

**`src/components/ui/button/button.css.ts`**
```ts
import { recipe, type RecipeVariants } from '@vanilla-extract/recipes'
import { vars } from '@/styles/theme.css'

export const buttonRecipe = recipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    whiteSpace: 'nowrap',
    borderRadius: vars.radius,
    fontSize: '0.875rem',
    fontWeight: 500,
    transition: 'all 0.15s ease',
    cursor: 'pointer',
    border: 'none',
    selectors: {
      '&:focus-visible': {
        outline: '2px solid',
        outlineColor: vars.color.ring,
        outlineOffset: '2px',
      },
      '&:disabled': {
        pointerEvents: 'none',
        opacity: 0.5,
      },
    },
  },
  variants: {
    variant: {
      default: {
        background: vars.color.primary,
        color: vars.color.primaryForeground,
        selectors: { '&:hover': { opacity: 0.9 } },
      },
      destructive: {
        background: vars.color.destructive,
        color: vars.color.destructiveForeground,
        selectors: { '&:hover': { opacity: 0.9 } },
      },
      outline: {
        border: `1px solid ${vars.color.border}`,
        background: vars.color.background,
        color: vars.color.foreground,
        selectors: {
          '&:hover': {
            background: vars.color.accent,
            color: vars.color.accentForeground,
          },
        },
      },
      secondary: {
        background: vars.color.secondary,
        color: vars.color.secondaryForeground,
        selectors: { '&:hover': { opacity: 0.8 } },
      },
      ghost: {
        background: 'transparent',
        selectors: {
          '&:hover': {
            background: vars.color.accent,
            color: vars.color.accentForeground,
          },
        },
      },
      link: {
        background: 'transparent',
        color: vars.color.primary,
        textDecoration: 'underline',
        textUnderlineOffset: '4px',
      },
    },
    size: {
      default: { height: '2.25rem', padding: '0.5rem 1rem' },
      sm: { height: '2rem', padding: '0.375rem 0.75rem', fontSize: '0.8125rem' },
      lg: { height: '2.75rem', padding: '0.5rem 2rem', fontSize: '1rem' },
      icon: { height: '2.25rem', width: '2.25rem', padding: 0 },
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
  },
})

export type ButtonVariants = RecipeVariants<typeof buttonRecipe>
```

**`src/components/ui/button/button.tsx`**
```tsx
import * as React from 'react'
import { cn } from '@/lib/utils'
import { buttonRecipe, type ButtonVariants } from './button.css'

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    NonNullable<ButtonVariants> {
  render?: React.ReactElement  // Base UI-style render prop for polymorphism
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, render, ...props }, ref) => {
    const Comp = render ? React.cloneElement : 'button'
    // ... implementation
    return (
      <button
        className={cn(buttonRecipe({ variant, size }), className)}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonRecipe }
```

---

## Phase 4: Third-Party Library Styling

Components wrapping third-party libraries (react-day-picker, recharts, embla) need scoped `globalStyle()`:

```ts
import { globalStyle, style } from '@vanilla-extract/css'
import { vars } from '@/styles/theme.css'

export const calendarWrapper = style({})

globalStyle(`${calendarWrapper} .rdp-day`, {
  borderRadius: vars.radius,
})
```

This keeps styles scoped without leaking globally.

---

## Phase 5: Demo App & Verification

### 5.1 Demo Page

Create a showcase page (`src/App.tsx`) that renders every component with all variants — serves as both visual test and documentation.

### 5.2 Visual Verification

For each component:
1. Compare side-by-side with shadcn/ui docs
2. Verify all variants render correctly
3. Verify light/dark theme switching
4. Verify focus states and keyboard navigation
5. Verify responsive behavior

### 5.3 Automated Testing

- Vitest for unit tests (component renders without errors)
- Playwright for visual regression (stretch goal)

---

## Phase 6: Documentation

### 6.1 README.md

- Project overview and motivation
- Installation/setup instructions
- How to copy components into your project
- Theme customization guide

### 6.2 Per-Component Documentation

Each component folder should include usage examples in comments at the top of the `.tsx` file.

---

## Verification Checklist

- [ ] All 51 components ported and rendering correctly
- [ ] Light and dark themes work via theme class toggle
- [ ] All component variants match shadcn originals visually
- [ ] Focus states and keyboard navigation work (Base UI handles this)
- [ ] No Tailwind CSS or Radix UI dependency anywhere
- [ ] Demo app showcases every component
- [ ] `npm run build` produces zero errors
- [ ] `npm run dev` runs the demo app without issues

---

## Risks & Mitigations

| Risk | Mitigation |
|------|-----------|
| Base UI API differs from Radix | Documented mapping table above; both are compound-component patterns |
| Data attribute differences (`data-state` → `data-open` etc.) | Translation table in Phase 2; consistent across all Base UI components |
| Base UI missing some Radix features | Base UI v1.0 covers all needed primitives; gaps filled by custom code |
| Third-party library DOM (react-day-picker, recharts) | Scoped `globalStyle()` targeting library class names |
| Dark mode edge cases | Handle with `selectors: { '.darkThemeClass &': { ... } }` |
| Missing Tailwind utilities | Each maps to explicit CSS — no utility is untranslatable |
| Bundle size | vanilla-extract = zero-runtime; Base UI = single package; net smaller than Radix + Tailwind |
