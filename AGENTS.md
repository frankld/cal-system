# AGENTS.md — Design System

This file guides AI agents (Claude Code, Codex, etc.) contributing to this design system.
It defines conventions for tokens & theming and component structure. Agents should follow
these rules by default, flag any deviation, and ask before proceeding when uncertain.

---

## Project Overview

- **Framework:** Next.js (default install)
- **Styling:** Tailwind CSS
- **Agent focus:** Tokens & theming, component structure
- **Component architecture:** Atomic Design (Atoms → Molecules → Organisms → Templates → Pages)
- **Theming scope:** Light mode + Dark mode

---

## Agent Behaviour

- **Balanced enforcement:** Follow conventions described here. If a task would require
  deviating from them, flag it explicitly and ask the user before proceeding.
- **Ask, don't assume:** When requirements are ambiguous — especially around token naming,
  semantic grouping, dark mode mappings, or which atomic level a component belongs to —
  pause and ask a clarifying question.
- **No silent overrides:** Never silently change existing token names, values, or Tailwind
  config keys. Surface proposed changes first.

---

## Token & Theming Conventions

### Where tokens live

All design tokens are defined in `tailwind.config.ts` (or `tailwind.config.js`) under the
`theme.extend` block. Do not hardcode colour values, spacing, or typography directly in
component files — always reference a token.

```ts
// tailwind.config.ts
theme: {
  extend: {
    colors: { ... },
    fontFamily: { ... },
    fontSize: { ... },
    spacing: { ... },
    borderRadius: { ... },
  }
}
```

### Token naming convention

Use a **semantic, two-level naming pattern:** `{category}-{role}`.

| Category    | Example tokens                                      |
|-------------|-----------------------------------------------------|
| `color`     | `color-background`, `color-surface`, `color-border` |
| `text`      | `text-primary`, `text-secondary`, `text-disabled`   |
| `brand`     | `brand-primary`, `brand-accent`                     |
| `feedback`  | `feedback-error`, `feedback-success`, `feedback-warning` |
| `spacing`   | Use Tailwind defaults unless a custom scale is needed |
| `radius`    | `radius-sm`, `radius-md`, `radius-lg`               |

Avoid raw colour names as token keys (e.g. `blue-500` as a semantic token). Prefer
`brand-primary` so the value can change without renaming the token.

---

## Dark Mode

Dark mode is implemented via Tailwind's `class` strategy. The `dark` class is applied to
the `<html>` element.

### Setup requirement

```ts
// tailwind.config.ts
darkMode: 'class',
```

### Defining dark mode values

Semantic colour tokens should have explicit dark mode counterparts defined in the global
CSS file (typically `app/globals.css`) using CSS custom properties:

```css
/* app/globals.css */

:root {
  --color-background: #ffffff;
  --color-surface: #f4f4f5;
  --color-border: #e4e4e7;
  --text-primary: #09090b;
  --text-secondary: #71717a;
}

.dark {
  --color-background: #09090b;
  --color-surface: #18181b;
  --color-border: #27272a;
  --text-primary: #fafafa;
  --text-secondary: #a1a1aa;
}
```

Then wire those CSS variables into the Tailwind config:

```ts
colors: {
  background: 'var(--color-background)',
  surface: 'var(--color-surface)',
  border: 'var(--color-border)',
},
textColor: {
  primary: 'var(--text-primary)',
  secondary: 'var(--text-secondary)',
},
```

### Agent rules for dark mode

- Every new colour token **must** have both a `:root` and a `.dark` value defined in
  `globals.css`. Flag if a token is added without a dark counterpart.
- Do not use Tailwind's `dark:` variant for colour overrides in components — rely on
  the CSS variable switching approach above for consistency.
- If a component uses a hardcoded colour class (e.g. `bg-white`), flag it and suggest
  the semantic token equivalent (e.g. `bg-background`).

---

## Component Structure — Atomic Design

### The five levels

| Level         | Definition                                                                 | Examples                           |
|---------------|----------------------------------------------------------------------------|------------------------------------|
| **Atoms**     | Smallest indivisible UI units. No dependencies on other components.        | Button, Input, Icon, Badge, Label  |
| **Molecules** | Simple combinations of atoms that form a single functional unit.           | SearchField, FormGroup, CardHeader |
| **Organisms** | Complex UI sections composed of molecules and/or atoms.                    | Navbar, ProductCard, CommentThread |
| **Templates** | Page-level layouts with placeholder slots. No real data, just structure.   | DashboardLayout, AuthLayout        |
| **Pages**     | Templates with real data injected. Maps 1:1 to Next.js routes.            | `/app/dashboard/page.tsx`          |

> **When in doubt about the level:** Ask before creating. A component placed at the wrong
> level is harder to refactor later than a naming mistake.

---

### Folder structure

```
src/
└── components/
    ├── atoms/
    │   └── Button/
    │       ├── Button.tsx
    │       ├── Button.test.tsx
    │       ├── Button.stories.tsx
    │       ├── Button.module.css
    │       └── index.ts
    ├── molecules/
    │   └── SearchField/
    │       ├── SearchField.tsx
    │       ├── SearchField.test.tsx
    │       ├── SearchField.stories.tsx
    │       ├── SearchField.module.css
    │       └── index.ts
    ├── organisms/
    ├── templates/
    └── pages/
```

Each component lives in its own **PascalCase folder** matching the component name.

---

### Required files per component

Every component folder must contain exactly these five files:

| File                        | Purpose                                                          |
|-----------------------------|------------------------------------------------------------------|
| `ComponentName.tsx`         | Component implementation                                         |
| `ComponentName.test.tsx`    | Unit / interaction tests                                         |
| `ComponentName.stories.tsx` | Storybook stories — at minimum: Default + all key variants       |
| `ComponentName.module.css`  | Scoped styles. Use `@apply` or CSS variables, never raw values   |
| `index.ts`                  | Barrel export — re-exports the component as a named export       |

**index.ts pattern:**
```ts
// src/components/atoms/Button/index.ts
export { Button } from './Button';
export type { ButtonProps } from './Button';
```

**Always use named exports.** Never use `export default` — named exports are explicit
and refactor-safe.

---

### Component authoring rules

- **Props interface** must be explicitly typed and exported alongside the component:
  ```ts
  export interface ButtonProps {
    variant: 'primary' | 'secondary' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    disabled?: boolean;
    children: React.ReactNode;
  }
  ```
- **No hardcoded colour or spacing values** in `.tsx` or `.module.css` — always
  reference a Tailwind token or CSS custom property.
- **Atoms must be stateless.** Flag any atom that introduces `useState` or data
  fetching and ask whether it should be promoted to a molecule.
- **Templates must contain no real data.** If a template receives API data directly,
  flag it — that logic belongs in a page or a dedicated data-fetching layer.
- **Pages** should live in `app/` for routing. Only add a mirror in
  `src/components/pages/` if the page needs to be shared or tested in Storybook.

---

### Promotion rules

If a component outgrows its level, promote it — don't patch it in place:

| Situation                                               | Action                          |
|---------------------------------------------------------|---------------------------------|
| An atom gains another atom as a required child          | Promote to molecule             |
| A molecule gains significant layout responsibility      | Promote to organism             |
| An organism becomes a full section with real data       | Promote to template or page     |
| Unsure whether to promote                               | Flag and ask before proceeding  |

---

## Transitions

### Token scale

Transition durations and easings are defined as tokens in `tailwind.config.ts`
under `theme.extend`. Never hardcode `transition`, `duration`, or `ease` values
inline in components.

```ts
// tailwind.config.ts
theme: {
  extend: {
    transitionDuration: {
      'fast':   '100ms',  // micro-interactions: toggles, checkboxes
      'base':   '200ms',  // default: buttons, inputs, badges
      'slow':   '300ms',  // larger elements: modals, drawers, panels
      'slower': '500ms',  // page-level or decorative transitions
    },
    transitionTimingFunction: {
      'ease-snappy': 'cubic-bezier(0.2, 0, 0, 1)',   // interactive controls
      'ease-smooth': 'cubic-bezier(0.4, 0, 0.2, 1)', // entrances / exits
      'ease-bounce': 'cubic-bezier(0.34, 1.56, 0.64, 1)', // playful / emphasis
    },
  }
}
```

And in `globals.css`, expose as CSS custom properties for use outside Tailwind:

```css
:root {
  --duration-fast:   100ms;
  --duration-base:   200ms;
  --duration-slow:   300ms;
  --duration-slower: 500ms;

  --ease-snappy: cubic-bezier(0.2, 0, 0, 1);
  --ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
}
```

---

### Applying transitions in components

Use Tailwind utility classes that reference the token scale:

```tsx
// Good — references token scale
<button className="transition-colors duration-base ease-snappy ...">

// Bad — hardcoded values
<button style={{ transition: 'background 150ms ease-in-out' }}>
```

**Default transition per element type:**

| Element type             | Duration  | Easing        | Properties              |
|--------------------------|-----------|---------------|-------------------------|
| Button                   | `base`    | `ease-snappy` | `colors`, `shadow`      |
| Input / Select           | `base`    | `ease-snappy` | `colors`, `ring`        |
| Badge                    | `fast`    | `ease-snappy` | `colors`                |
| Modal / Drawer           | `slow`    | `ease-smooth` | `opacity`, `transform`  |
| Tooltip / Popover        | `fast`    | `ease-smooth` | `opacity`, `transform`  |
| Page-level               | `slower`  | `ease-smooth` | `opacity`               |
| Decorative / emphasis    | `slow`    | `ease-bounce` | `transform`             |

---

### Agent rules for transitions

- Every interactive element (button, input, link, toggle) **must** include a transition.
  Flag any interactive component missing one.
- Use `transition-colors` as the default property set. Expand only when the component
  visually requires it (e.g. `transition-transform` for a drawer).
- **Never animate `all`** — it causes unpredictable repaints. Use specific property
  utilities (`transition-colors`, `transition-opacity`, `transition-transform`).
- Respect `prefers-reduced-motion`. Wrap motion-heavy transitions in:
  ```css
  @media (prefers-reduced-motion: reduce) {
    * { transition-duration: 0.01ms !important; }
  }
  ```
  Add this block to `globals.css` once and don't override it per-component.
- Do not introduce a new duration or easing value without flagging it and asking first.

---

## Component Variants

### What a variant is

A **variant** is a named, mutually exclusive visual style of a component controlled
by a single `variant` prop. A **size** is a separate orthogonal axis controlled by
a `size` prop. Keep them separate — never encode size into a variant name.

```ts
// Correct — variant and size are independent axes
variant: 'primary' | 'secondary' | 'ghost'
size: 'sm' | 'md' | 'lg'

// Wrong — size encoded into variant
variant: 'primary-sm' | 'primary-lg'
```

---

### Defining variants

All variant→class mappings are defined as a `const` map at the top of the component
file, above the component function. This keeps the logic scannable and easy to extend.

```ts
// Button.tsx

const variantClasses = {
  primary: 'bg-brand-primary text-white hover:opacity-90',
  secondary: 'bg-surface text-primary border border-border hover:bg-border',
  ghost: 'bg-transparent text-primary hover:bg-surface',
} satisfies Record<ButtonVariant, string>;

const sizeClasses = {
  sm: 'text-sm px-3 py-1.5',
  md: 'text-base px-4 py-2',
  lg: 'text-lg px-5 py-2.5',
} satisfies Record<ButtonSize, string>;
```

Then apply inside the component:

```tsx
<button
  className={`${variantClasses[variant]} ${sizeClasses[size]} transition-colors duration-base ease-snappy ...`}
>
```

---

### Naming conventions

| Axis      | Allowed values                              | Notes                                    |
|-----------|---------------------------------------------|------------------------------------------|
| `variant` | `primary`, `secondary`, `ghost`, `danger`   | Visual intent — never a size or state    |
| `size`    | `sm`, `md`, `lg`, `xl`                      | T-shirt sizing only                      |
| `state`   | Handled via HTML attributes / CSS           | `disabled`, `aria-*` — not a prop        |
| `tone`    | `default`, `success`, `error`, `warning`    | For feedback components (Badge, Alert)   |

Do not invent new variant axes without flagging and asking first.

---

### Storybook coverage rule

Every variant and size combination must have a dedicated Storybook story. At minimum:

```ts
// Button.stories.tsx
export const Primary: Story   = { args: { variant: 'primary',   size: 'md' } };
export const Secondary: Story = { args: { variant: 'secondary', size: 'md' } };
export const Ghost: Story     = { args: { variant: 'ghost',     size: 'md' } };
export const Sizes: Story     = { ... }; // renders sm / md / lg side by side
export const Disabled: Story  = { args: { variant: 'primary', disabled: true } };
```

An agent must never add a new variant without also adding the corresponding story.

---

### Agent rules for variants

- Always define variant maps as a typed `const` above the component — never inline
  ternaries or `clsx` chains as the primary branching mechanism.
- `satisfies Record<VariantType, string>` must be used on every map so TypeScript
  catches missing or misnamed keys at compile time.
- Adding a new variant requires: updating the props union type, the variant map,
  the Storybook story, and the props table in the story's `argTypes`. Flag if any
  of these four are missing.
- Removing a variant requires asking first — it may be a breaking change.

---

## What Agents Should NOT Do Without Asking

**Tokens & theming:**
- Rename existing token keys in `tailwind.config.ts`
- Remove or restructure the `:root` / `.dark` blocks in `globals.css`
- Introduce a new token category not listed above
- Switch the `darkMode` strategy from `class` to `media`
- Add a third-party theming library (e.g. `next-themes`) without discussion

**Component structure:**
- Place a component in a different atomic level than what was requested
- Add files to a component folder beyond the five required files
- Use `export default` anywhere in the component library
- Introduce state into an atom
- Skip creating any of the five required files for a new component

**Transitions:**
- Add a new duration or easing token
- Animate `all` properties
- Override the `prefers-reduced-motion` block

**Variants:**
- Add or remove a variant without updating all four required locations
- Encode size into a variant name
- Create a new variant axis without asking first

---

## Checklists

### Token task checklist

- [ ] Token follows the `{category}-{role}` naming pattern
- [ ] Value is a CSS variable reference in Tailwind config, not a hardcoded hex
- [ ] Both `:root` and `.dark` values are defined in `globals.css`
- [ ] No component file references a raw colour value directly
- [ ] `tailwind.config.ts` remains valid TypeScript with no broken references

### New component checklist

- [ ] Correct atomic level chosen — if uncertain, confirmed with user
- [ ] Folder is PascalCase and matches the component name exactly
- [ ] All five required files are present
- [ ] Props interface is typed and exported
- [ ] Named export used — no `export default`
- [ ] No hardcoded colour or spacing values
- [ ] Atom has no local state or data fetching
- [ ] Template contains no real data
- [ ] Every interactive element has a transition using the token scale
- [ ] Variant and size maps defined as typed `const` above the component
- [ ] `satisfies Record<VariantType, string>` used on every variant/size map
- [ ] Storybook story exists for every variant, size, and disabled state