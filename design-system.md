# BookMyDoc – Design System Documentation

> **Version:** 1.0  
> **Framework:** Next.js + shadcn/ui + Tailwind CSS  
> **Accessibility:** Radix UI (via shadcn)  
> **Reference:** Mind Care Dashboard UI

---

## 1. Design System Overview

| Attribute | Value |
|---|---|
| **Visual Vibe** | Clean, modern, soft & approachable healthcare SaaS |
| **UI Tone** | Medical/wellness B2B dashboard with consumer-friendly warmth |
| **Layout Philosophy** | Sidebar-driven navigation, card-based content, generous whitespace |
| **Design Principles** | Clarity, consistency, hierarchy through color & spacing, rounded & friendly UI |

---

## 2. Foundations

### 2.1 Color System

#### Primary Palette

| Token | HEX | RGB | Usage |
|---|---|---|---|
| `color.primary.50` | `#EEF2FF` | 238,242,255 | Primary tinted backgrounds |
| `color.primary.100` | `#E0E7FF` | 224,231,255 | Hover tint, sidebar active bg |
| `color.primary.200` | `#C7D2FE` | 199,210,254 | Light accent areas |
| `color.primary.300` | `#A5B4FC` | 165,180,252 | Focus rings |
| `color.primary.400` | `#818CF8` | 129,140,248 | Chart bar fills |
| `color.primary.500` | `#6366F1` | 99,102,241 | **Primary brand color** – buttons, active nav, links |
| `color.primary.600` | `#4F46E5` | 79,70,229 | Button hover |
| `color.primary.700` | `#4338CA` | 67,56,202 | Active/pressed states |
| `color.primary.800` | `#3730A3` | 55,48,163 | Dark accent text |
| `color.primary.900` | `#312E81` | 49,46,129 | Deep contrast text |

#### Secondary Palette (Lavender)

| Token | HEX | Usage |
|---|---|---|
| `color.secondary.50` | `#F5F3FF` | Page background, card tints |
| `color.secondary.100` | `#EDE9FE` | Sidebar background |
| `color.secondary.200` | `#DDD6FE` | Sidebar hover |
| `color.secondary.500` | `#8B5CF6` | Secondary accent |

#### Accent Colors (Counseling Type Indicators)

| Token | HEX | Usage |
|---|---|---|
| `color.accent.pink` | `#EC4899` | Couple Counselling badge |
| `color.accent.orange` | `#F97316` | Teen Counselling badge |
| `color.accent.green` | `#22C55E` | Family/general success |
| `color.accent.purple` | `#A855F7` | Individual Counselling badge |
| `color.accent.amber` | `#F59E0B` | Premium CTA, warning |

#### Neutral (Gray Scale)

| Token | HEX | Usage |
|---|---|---|
| `color.neutral.50` | `#F8FAFC` | Page background |
| `color.neutral.100` | `#F1F5F9` | Card background alt |
| `color.neutral.200` | `#E2E8F0` | Borders, dividers |
| `color.neutral.300` | `#CBD5E1` | Disabled borders |
| `color.neutral.400` | `#94A3B8` | Placeholder text |
| `color.neutral.500` | `#64748B` | Secondary text |
| `color.neutral.600` | `#475569` | Body text |
| `color.neutral.700` | `#334155` | Heading text |
| `color.neutral.800` | `#1E293B` | Primary text |
| `color.neutral.900` | `#0F172A` | Darkest text |

#### Status Colors

| Token | HEX | Usage |
|---|---|---|
| `color.success.500` | `#22C55E` | Positive change indicators, success |
| `color.success.50` | `#F0FDF4` | Success background |
| `color.warning.500` | `#F59E0B` | Warning badges |
| `color.warning.50` | `#FFFBEB` | Warning background |
| `color.error.500` | `#EF4444` | Reject buttons, negative change |
| `color.error.50` | `#FEF2F2` | Error background |
| `color.info.500` | `#3B82F6` | Info badges, video call icons |
| `color.info.50` | `#EFF6FF` | Info background |

#### shadcn/ui Theme Token Mapping

**Light Theme (`:root`)**

```css
:root {
  --background: 210 40% 98%;        /* #F8FAFC */
  --foreground: 222 47% 11%;        /* #1E293B */
  --card: 0 0% 100%;                /* #FFFFFF */
  --card-foreground: 222 47% 11%;   /* #1E293B */
  --popover: 0 0% 100%;             /* #FFFFFF */
  --popover-foreground: 222 47% 11%;
  --primary: 239 84% 67%;           /* #6366F1 */
  --primary-foreground: 0 0% 100%;  /* #FFFFFF */
  --secondary: 263 70% 96%;         /* #F5F3FF */
  --secondary-foreground: 239 84% 67%;
  --muted: 210 40% 96%;             /* #F1F5F9 */
  --muted-foreground: 215 16% 47%;  /* #64748B */
  --accent: 263 70% 96%;            /* #F5F3FF */
  --accent-foreground: 239 84% 67%;
  --destructive: 0 84% 60%;         /* #EF4444 */
  --destructive-foreground: 0 0% 100%;
  --border: 214 32% 91%;            /* #E2E8F0 */
  --input: 214 32% 91%;
  --ring: 239 84% 67%;              /* #6366F1 */
  --radius: 0.75rem;
}
```

**Dark Theme (`.dark`)**

```css
.dark {
  --background: 222 47% 11%;        /* #1E293B */
  --foreground: 210 40% 98%;        /* #F8FAFC */
  --card: 217 33% 17%;              /* #1E293B */
  --card-foreground: 210 40% 98%;
  --popover: 217 33% 17%;
  --popover-foreground: 210 40% 98%;
  --primary: 239 84% 67%;           /* #6366F1 */
  --primary-foreground: 0 0% 100%;
  --secondary: 217 33% 17%;
  --secondary-foreground: 210 40% 98%;
  --muted: 217 33% 17%;
  --muted-foreground: 215 20% 65%;
  --accent: 217 33% 17%;
  --accent-foreground: 210 40% 98%;
  --destructive: 0 63% 31%;
  --destructive-foreground: 210 40% 98%;
  --border: 217 33% 17%;
  --input: 217 33% 17%;
  --ring: 239 84% 67%;
}
```

---

### 2.2 Typography System

| Attribute | Value |
|---|---|
| **Font Family** | `Inter` (Google Fonts) — *Assumption: closest match to screenshot* |
| **Fallback** | `system-ui, -apple-system, sans-serif` |

#### Type Scale

| Token | Size | Weight | Line Height | Tailwind | Usage |
|---|---|---|---|---|---|
| `text.display` | 32px | 700 | 1.2 | `text-3xl font-bold` | Page titles |
| `text.heading.h1` | 24px | 700 | 1.3 | `text-2xl font-bold` | Section headers |
| `text.heading.h2` | 20px | 600 | 1.4 | `text-xl font-semibold` | Card titles |
| `text.heading.h3` | 16px | 600 | 1.5 | `text-base font-semibold` | Subsection headers |
| `text.heading.h4` | 14px | 600 | 1.5 | `text-sm font-semibold` | Small headers |
| `text.body` | 14px | 400 | 1.6 | `text-sm` | Default body text |
| `text.body.small` | 13px | 400 | 1.5 | `text-xs` | Table content |
| `text.caption` | 12px | 400 | 1.4 | `text-xs` | Meta text, timestamps |
| `text.label` | 12px | 500 | 1.4 | `text-xs font-medium` | Form labels, badges |
| `text.stat` | 28px | 700 | 1.2 | `text-2xl font-bold` | Stat card numbers |

---

### 2.3 Spacing System

> **Base:** 4pt grid system

| Token | Value | Usage |
|---|---|---|
| `spacing.0` | 0px | Reset |
| `spacing.1` | 4px | Tight inline gaps |
| `spacing.2` | 8px | Icon-text gaps, badge padding |
| `spacing.3` | 12px | Small card padding, input padding |
| `spacing.4` | 16px | Standard card padding, gaps |
| `spacing.5` | 20px | Section spacing |
| `spacing.6` | 24px | Card padding, content gaps |
| `spacing.8` | 32px | Section margins |
| `spacing.10` | 40px | Large section spacing |
| `spacing.12` | 48px | Page padding |
| `spacing.16` | 64px | Major section breaks |

---

### 2.4 Grid & Layout

| Attribute | Value |
|---|---|
| **Grid System** | CSS Grid + Flexbox hybrid |
| **Sidebar Width** | 240px (fixed) |
| **Content Max Width** | 1280px |
| **Right Panel** | 320px (fixed) |
| **Main Grid** | Auto-fill remaining space |
| **Gutter** | 24px |

#### Responsive Breakpoints

| Token | Value | Description |
|---|---|---|
| `screen.sm` | 640px | Mobile landscape |
| `screen.md` | 768px | Tablet |
| `screen.lg` | 1024px | Desktop (sidebar collapses) |
| `screen.xl` | 1280px | Large desktop |
| `screen.2xl` | 1536px | Extra wide |

---

### 2.5 Radius System

| Token | Value | Tailwind | Usage |
|---|---|---|---|
| `radius.none` | 0px | `rounded-none` | — |
| `radius.sm` | 4px | `rounded-sm` | Small badges |
| `radius.md` | 8px | `rounded-md` | Inputs, small buttons |
| `radius.lg` | 12px | `rounded-lg` | Cards, modals, stat cards |
| `radius.xl` | 16px | `rounded-xl` | Large cards, panels |
| `radius.full` | 9999px | `rounded-full` | Avatars, date pills, icon buttons |

**shadcn `--radius` mapping:** `0.75rem` (12px)

---

### 2.6 Elevation / Shadow System

| Token | CSS Shadow | Usage |
|---|---|---|
| `shadow.none` | `none` | Flat elements |
| `shadow.xs` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle card borders |
| `shadow.sm` | `0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)` | Stat cards, input focus |
| `shadow.md` | `0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.06)` | Cards, dropdowns |
| `shadow.lg` | `0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)` | Modals, popovers |
| `shadow.xl` | `0 20px 25px rgba(0,0,0,0.1), 0 10px 10px rgba(0,0,0,0.04)` | Sticky elements |

---

### 2.7 Iconography System

| Attribute | Value |
|---|---|
| **Library** | Lucide React (default for shadcn) |
| **Style** | Outline (stroke-based) |
| **Stroke Width** | 1.5–2px |
| **Corner Style** | Rounded |
| **Sizes** | 16px (inline), 20px (nav/table), 24px (cards/actions) |

---

### 2.8 Motion System

| Token | Value | Usage |
|---|---|---|
| `duration.fast` | 150ms | Button hover, focus ring |
| `duration.normal` | 200ms | Card transitions, dropdown |
| `duration.slow` | 300ms | Modal open/close, sidebar |
| `easing.default` | `cubic-bezier(0.4, 0, 0.2, 1)` | General transitions |
| `easing.in` | `cubic-bezier(0.4, 0, 1, 1)` | Exit animations |
| `easing.out` | `cubic-bezier(0, 0, 0.2, 1)` | Enter animations |

Tailwind: `transition-all duration-200 ease-in-out`

---

## 3. shadcn/ui Component Mapping

### Button

| Spec | Value |
|---|---|
| **shadcn Base** | `Button` |
| **Variants** | `default` (primary indigo), `outline` (border only), `ghost` (transparent), `destructive` (red) |
| **Sizes** | `sm` (32px h), `default` (40px h), `lg` (48px h) |
| **States** | Default, Hover, Active, Disabled, Focus |
| **Border Radius** | `rounded-lg` (12px) |
| **Example** | `<Button variant="default" size="sm">Add New</Button>` |

### Input / Search

| Spec | Value |
|---|---|
| **shadcn Base** | `Input` |
| **Height** | 40px |
| **Border** | 1px `--border` |
| **Radius** | `rounded-lg` |
| **Padding** | 12px horizontal |
| **States** | Default, Focus (ring-2 primary), Error (ring-2 destructive) |
| **Example** | `<Input placeholder="Search" className="rounded-lg" />` |

### Card

| Spec | Value |
|---|---|
| **shadcn Base** | `Card`, `CardHeader`, `CardContent`, `CardTitle` |
| **Background** | `--card` (white) |
| **Border** | 1px `--border` |
| **Radius** | `rounded-xl` (16px) |
| **Shadow** | `shadow-sm` |
| **Padding** | 24px |

### Table

| Spec | Value |
|---|---|
| **shadcn Base** | `Table`, `TableHeader`, `TableRow`, `TableCell` |
| **Header BG** | `--muted` |
| **Row height** | 56px |
| **Hover** | `--accent` bg on row hover |
| **Border** | Bottom border per row using `--border` |

### Avatar

| Spec | Value |
|---|---|
| **shadcn Base** | `Avatar`, `AvatarImage`, `AvatarFallback` |
| **Sizes** | 32px (table), 40px (header/cards), 48px (profile) |
| **Radius** | `rounded-full` |

### Badge

| Spec | Value |
|---|---|
| **shadcn Base** | `Badge` |
| **Variants** | `default`, `secondary`, `outline`, `destructive`, custom colors per category |
| **Radius** | `rounded-md` |
| **Padding** | `px-2 py-0.5` |
| **Font** | `text-xs font-medium` |

### Select / Dropdown

| Spec | Value |
|---|---|
| **shadcn Base** | `Select`, `SelectTrigger`, `SelectContent`, `SelectItem` |
| **Height** | 36px |
| **Radius** | `rounded-lg` |
| **Border** | `--border` |

### Dialog / Modal

| Spec | Value |
|---|---|
| **shadcn Base** | `Dialog`, `DialogContent`, `DialogHeader`, `DialogTitle` |
| **Radius** | `rounded-xl` |
| **Shadow** | `shadow-lg` |
| **Overlay** | Black 50% opacity |
| **Animation** | Fade + scale, `duration-200` |

### Tabs (Date Strip)

| Spec | Value |
|---|---|
| **shadcn Base** | Custom date strip using `toggle` pattern |
| **Active** | `bg-primary text-white rounded-lg` |
| **Inactive** | `bg-transparent text-muted-foreground` |
| **Size** | 40×40px per date cell |

---

## 4. Visible Components Extracted

- ✅ Button (Add New, Filter, Accept, Reject, View Plans)
- ✅ Input (Search bar)
- ✅ Card (Stat cards, appointment request cards, premium CTA)
- ✅ Table (Schedule list)
- ✅ Avatar (User profiles, patient photos)
- ✅ Badge (Counseling type indicators)
- ✅ Select (Month picker, "This Month" dropdown)
- ✅ Sidebar / Navigation (Left sidebar with icons)
- ✅ Breadcrumb-like date strip (Upcoming appointments)
- ✅ Bar Chart (Patients Overview)
- ✅ Icon Buttons (Video call, phone call, more menu)

---

## 5. Token Naming Convention

```
{category}.{element}.{variant}.{state}

Examples:
  color.primary.500
  color.neutral.200
  text.heading.h1
  spacing.6
  radius.lg
  shadow.md
  button.primary.bg.default
  button.primary.bg.hover
  button.destructive.bg.default
```

**Rules:**
- All lowercase, dot-separated
- Category first: `color`, `text`, `spacing`, `radius`, `shadow`
- Element/variant next: `primary`, `heading`, `lg`
- State last (if applicable): `default`, `hover`, `active`, `disabled`

---

## 6. Accessibility Guidelines

| Area | Standard |
|---|---|
| **Contrast** | WCAG 2.1 AA (4.5:1 text, 3:1 large text) |
| **Keyboard Nav** | Full tab navigation, Enter/Space activation |
| **Focus Ring** | `ring-2 ring-primary ring-offset-2` (visible on all interactive elements) |
| **Min Tap Target** | 44×44px (touch), 32×32px (desktop) |
| **Error Messages** | Inline below input, `text-destructive`, `role="alert"` |
| **Form Validation** | Real-time validation with aria-invalid, aria-describedby |
| **Screen Reader** | All icons with `aria-label`, images with `alt` |
| **Color Alone** | Never use color alone to convey information; use icons/text |

---

## 7. UX Writing Guidelines

| Element | Convention |
|---|---|
| **Button Labels** | Action verbs: "Add New", "Accept", "Reject", "View Plans", "Filter" |
| **Empty States** | Friendly, helpful: "No appointments scheduled yet. Create your first one!" |
| **Error Messages** | Specific: "Please enter a valid email address" (not "Invalid input") |
| **Confirmations** | "Are you sure you want to cancel this appointment?" with Clear CTA buttons |
| **Tooltips** | Concise noun phrases: "Video call", "Filter appointments" |
| **Tone** | Professional, warm, simple — appropriate for healthcare context |

---

## 8. Implementation Deliverables

### A) CSS Variables (shadcn style)

```css
@layer base {
  :root {
    --background: 210 40% 98%;
    --foreground: 222 47% 11%;
    --card: 0 0% 100%;
    --card-foreground: 222 47% 11%;
    --popover: 0 0% 100%;
    --popover-foreground: 222 47% 11%;
    --primary: 239 84% 67%;
    --primary-foreground: 0 0% 100%;
    --secondary: 263 70% 96%;
    --secondary-foreground: 239 84% 67%;
    --muted: 210 40% 96%;
    --muted-foreground: 215 16% 47%;
    --accent: 263 70% 96%;
    --accent-foreground: 239 84% 67%;
    --destructive: 0 84% 60%;
    --destructive-foreground: 0 0% 100%;
    --border: 214 32% 91%;
    --input: 214 32% 91%;
    --ring: 239 84% 67%;
    --radius: 0.75rem;

    /* Extended tokens */
    --success: 142 71% 45%;
    --success-foreground: 0 0% 100%;
    --warning: 38 92% 50%;
    --warning-foreground: 0 0% 100%;
    --info: 217 91% 60%;
    --info-foreground: 0 0% 100%;

    /* Sidebar */
    --sidebar-bg: 263 70% 96%;
    --sidebar-active: 239 84% 67%;
    --sidebar-text: 215 16% 47%;
    --sidebar-active-text: 0 0% 100%;
  }

  .dark {
    --background: 222 47% 11%;
    --foreground: 210 40% 98%;
    --card: 217 33% 17%;
    --card-foreground: 210 40% 98%;
    --popover: 222 47% 11%;
    --popover-foreground: 210 40% 98%;
    --primary: 239 84% 67%;
    --primary-foreground: 0 0% 100%;
    --secondary: 217 33% 17%;
    --secondary-foreground: 210 40% 98%;
    --muted: 217 33% 17%;
    --muted-foreground: 215 20% 65%;
    --accent: 217 33% 17%;
    --accent-foreground: 210 40% 98%;
    --destructive: 0 63% 31%;
    --destructive-foreground: 210 40% 98%;
    --border: 217 33% 17%;
    --input: 217 33% 17%;
    --ring: 239 84% 67%;

    --success: 142 71% 45%;
    --success-foreground: 0 0% 100%;
    --warning: 38 92% 50%;
    --warning-foreground: 0 0% 100%;
    --info: 217 91% 60%;
    --info-foreground: 0 0% 100%;

    --sidebar-bg: 222 47% 11%;
    --sidebar-active: 239 84% 67%;
    --sidebar-text: 215 20% 65%;
    --sidebar-active-text: 0 0% 100%;
  }
}
```

### B) Tailwind Config

```ts
// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        success: {
          DEFAULT: "hsl(var(--success))",
          foreground: "hsl(var(--success-foreground))",
        },
        warning: {
          DEFAULT: "hsl(var(--warning))",
          foreground: "hsl(var(--warning-foreground))",
        },
        info: {
          DEFAULT: "hsl(var(--info))",
          foreground: "hsl(var(--info-foreground))",
        },
        sidebar: {
          bg: "hsl(var(--sidebar-bg))",
          active: "hsl(var(--sidebar-active))",
          text: "hsl(var(--sidebar-text))",
          "active-text": "hsl(var(--sidebar-active-text))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
```

### C) Token JSON

```json
{
  "colors": {
    "primary": {
      "50": "#EEF2FF", "100": "#E0E7FF", "200": "#C7D2FE", "300": "#A5B4FC",
      "400": "#818CF8", "500": "#6366F1", "600": "#4F46E5", "700": "#4338CA",
      "800": "#3730A3", "900": "#312E81"
    },
    "secondary": {
      "50": "#F5F3FF", "100": "#EDE9FE", "200": "#DDD6FE", "500": "#8B5CF6"
    },
    "neutral": {
      "50": "#F8FAFC", "100": "#F1F5F9", "200": "#E2E8F0", "300": "#CBD5E1",
      "400": "#94A3B8", "500": "#64748B", "600": "#475569", "700": "#334155",
      "800": "#1E293B", "900": "#0F172A"
    },
    "success": { "50": "#F0FDF4", "500": "#22C55E" },
    "warning": { "50": "#FFFBEB", "500": "#F59E0B" },
    "error":   { "50": "#FEF2F2", "500": "#EF4444" },
    "info":    { "50": "#EFF6FF", "500": "#3B82F6" }
  },
  "typography": {
    "fontFamily": "Inter, system-ui, -apple-system, sans-serif",
    "scale": {
      "display":  { "size": "32px", "weight": 700, "lineHeight": 1.2 },
      "h1":       { "size": "24px", "weight": 700, "lineHeight": 1.3 },
      "h2":       { "size": "20px", "weight": 600, "lineHeight": 1.4 },
      "h3":       { "size": "16px", "weight": 600, "lineHeight": 1.5 },
      "h4":       { "size": "14px", "weight": 600, "lineHeight": 1.5 },
      "body":     { "size": "14px", "weight": 400, "lineHeight": 1.6 },
      "caption":  { "size": "12px", "weight": 400, "lineHeight": 1.4 },
      "label":    { "size": "12px", "weight": 500, "lineHeight": 1.4 }
    }
  },
  "spacing": {
    "1": "4px", "2": "8px", "3": "12px", "4": "16px",
    "5": "20px", "6": "24px", "8": "32px", "10": "40px",
    "12": "48px", "16": "64px"
  },
  "radius": {
    "none": "0px", "sm": "4px", "md": "8px",
    "lg": "12px", "xl": "16px", "full": "9999px"
  },
  "shadows": {
    "xs":  "0 1px 2px rgba(0,0,0,0.05)",
    "sm":  "0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)",
    "md":  "0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.06)",
    "lg":  "0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)",
    "xl":  "0 20px 25px rgba(0,0,0,0.1), 0 10px 10px rgba(0,0,0,0.04)"
  }
}
```

---

*Design System generated from Mind Care Dashboard reference. All unlabeled values are inferred assumptions based on visual analysis aligned with the Indigo/Tailwind palette.*
