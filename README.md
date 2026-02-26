# Nexus Design System

A comprehensive, enterprise-grade design system with sci-fi aesthetics, glass morphism effects, and neon glow animations. Built with Next.js 16, React 19, and Tailwind CSS.

![Nexus Design System](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

### 🎨 Design Tokens
- **Color System**: Complete color palette with OKLCH color space
- **Typography**: Font scales, weights, and line heights
- **Spacing**: Consistent spacing scale
- **Border Radius**: Rounded corner values
- **Elevation**: Shadow and depth system

### 🧩 Components
- Buttons, Inputs, Selects, Checkboxes
- Cards, Dialogs, Sheets, Tabs
- Badges, Avatars, Progress
- And more shadcn/ui components

### 📊 Data Visualization
- Area Charts, Bar Charts, Line Charts
- Pie Charts, Radar Charts
- Custom tooltips and animations

### 🎭 Animations
- Hover effects with neon glow
- Loading spinners and progress indicators
- Page transitions (Fade, Slide, Scale, Blur, Flip)
- Stagger animations
- AI thinking patterns

### 📱 Templates
- **Dashboard**: Project/task management with metrics
- **Profile Details**: User profile page
- **Profile Edit**: User registration/edit form
- **AI Agent Details**: AI agent configuration view
- **AI Agent Edit**: AI agent creation/editing
- **Organogram**: Interactive organization chart with React Flow
- **Operations Flow**: Flow diagram editor with React Flow

## 🚀 Getting Started

```bash
# Install dependencies
bun install

# Run development server
bun run dev

# Build for production
bun run build
```

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui (New York style)
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Flow Diagrams**: @xyflow/react
- **Icons**: Lucide React

## 🎯 Design Principles

1. **Glass Morphism**: Backdrop blur effects with semi-transparent backgrounds
2. **Neon Glow**: Primary color glows and shadows
3. **Sci-Fi Aesthetics**: Grid backgrounds, animated gradients
4. **Accessibility**: WCAG compliant, keyboard navigation
5. **Responsive**: Mobile-first design approach

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx          # Main design system page
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── ui/               # shadcn/ui components
│   └── design-system/    # Design system sections
│       ├── ColorSystem.tsx
│       ├── TypographySystem.tsx
│       ├── ComponentLibrary.tsx
│       ├── InteractionMotion.tsx
│       ├── OrgChartPage.tsx
│       ├── FlowOperationsPage.tsx
│       └── ...
└── lib/
    └── utils.ts          # Utility functions
```

## 🎨 Customization

### Theme Colors

The design system uses CSS custom properties for theming:

```css
:root {
  --primary: oklch(0.60 0.22 165);
  --background: oklch(0.94 0.005 245);
  /* ... more variables */
}

.dark {
  --primary: oklch(0.75 0.20 165);
  --background: oklch(0.12 0.02 260);
  /* ... dark mode variables */
}
```

### Adding New Components

1. Use the existing shadcn/ui components as base
2. Apply glass morphism with `glass-card` class
3. Add neon glow effects with `glow-*` utilities
4. Follow the established animation patterns

## 📝 License

MIT License - feel free to use in your projects!

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.
