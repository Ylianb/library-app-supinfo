# 📚 Library - Modern SaaS Design

A modern, minimal library search application built with React, TypeScript, and Tailwind CSS.

## 🎨 Design Philosophy

This project showcases **modern SaaS UI design** principles:

### Visual Design
- **Minimalist & Clean** - Lots of whitespace, clear hierarchy
- **Neutral Palette** - Gray scale with single accent color (blue)
- **Soft Rounded Corners** - `rounded-lg` and `rounded-xl`
- **Subtle Shadows** - `shadow-sm` and `shadow-md` only
- **Accessible Contrasts** - WCAG AA compliant

### Inspired By
- Linear (clean, fast UI)
- Stripe (documentation style)
- Vercel (minimal design)
- Notion (content-focused)

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling (NO custom CSS)
- **Vite** - Fast build tool
- **React Router** - Client-side routing
- **Open Library API** - Book data

## 🎯 Features

✅ **Quick Search** - Instant search from any page
✅ **Advanced Search** - Multiple filter options
✅ **Book Details** - Comprehensive book information
✅ **Responsive** - Mobile-first design
✅ **Clean Code** - Organized, readable Tailwind classes
✅ **No Custom CSS** - Pure Tailwind utilities

## 📂 Project Structure

```
library-saas/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── Header.tsx    # Navigation header
│   │   ├── BookCard.tsx  # Book card (React.memo)
│   │   └── Common.tsx    # Loading, Error, Empty states
│   ├── pages/            # Route pages
│   │   ├── HomePage.tsx
│   │   ├── SearchResultsPage.tsx
│   │   ├── AdvancedSearchPage.tsx
│   │   └── BookDetailPage.tsx
│   ├── contexts/         # React Context
│   │   └── SearchContext.tsx
│   ├── hooks/            # Custom hooks
│   │   └── useLibrary.ts
│   ├── types/            # TypeScript types
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css         # Tailwind directives only
├── tailwind.config.js    # Custom palette
├── package.json
└── vite.config.ts
```

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will open at `http://localhost:3000`

## 🎨 Tailwind Configuration

### Color Palette

```js
colors: {
  neutral: {
    50: '#fafafa',
    100: '#f5f5f5',
    // ... gray scale
    900: '#171717',
    950: '#0a0a0a',
  },
  accent: {
    500: '#0c93ea',  // Primary blue
    600: '#0074c6',  // Hover state
    // ... full blue scale
  }
}
```

### Design Tokens

- **Font**: Inter (system fallback)
- **Spacing**: Tailwind defaults
- **Borders**: `rounded-lg`, `rounded-xl`
- **Shadows**: `shadow-sm`, `shadow-md`, `shadow-lg`

## 📱 Responsive Design

Mobile-first approach using Tailwind breakpoints:

```tsx
// Example: Responsive grid
className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"

// Example: Responsive text
className="text-xl sm:text-2xl lg:text-3xl"

// Example: Show/hide on mobile
className="hidden sm:inline-flex"
```

## 🧩 Component Examples

### Button (Primary)
```tsx
<button className="inline-flex items-center justify-center h-11 px-6 text-sm font-medium text-white bg-accent-600 hover:bg-accent-700 rounded-lg transition-colors">
  Click me
</button>
```

### Input Field
```tsx
<input
  className="w-full h-10 px-4 text-sm bg-white dark:bg-neutral-950 border border-neutral-300 dark:border-neutral-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500"
  placeholder="Search..."
/>
```

### Card
```tsx
<div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-6">
  {/* Content */}
</div>
```

## 🎯 Design Principles Used

### 1. Hierarchy
- Clear typography scale (text-sm to text-5xl)
- Consistent spacing (p-4, gap-6, etc.)
- Visual weight (font-medium, font-semibold, font-bold)

### 2. Whitespace
- Generous padding and margins
- Empty states with breathing room
- Not cluttered with information

### 3. Consistency
- Reusable height values (h-9, h-10, h-11)
- Consistent border radius
- Unified color palette

### 4. Accessibility
- Proper color contrast
- Focus states on all interactive elements
- Semantic HTML
- ARIA labels where needed

## 🔧 Tailwind Best Practices

✅ **DO**
- Use utility classes directly in JSX
- Keep class lists organized (layout → spacing → colors → states)
- Use Tailwind's responsive prefixes (sm:, md:, lg:)
- Leverage dark mode with `dark:` prefix

❌ **DON'T**
- Write custom CSS
- Use `@apply` (keep it pure Tailwind)
- Mix inline styles with Tailwind
- Create unnecessary wrapper divs

## 🎨 Color Usage Guide

```tsx
// Text
text-neutral-900        // Primary text
text-neutral-600        // Secondary text
text-neutral-400        // Placeholder

// Backgrounds
bg-white               // Cards, surfaces
bg-neutral-50          // Subtle background
bg-neutral-100         // Input backgrounds

// Accents
bg-accent-600          // Primary actions
text-accent-600        // Links, highlights
border-accent-500      // Focus rings
```

## 📊 Performance

- **React.memo** on BookCard component
- **Lazy loading** for images
- **Code splitting** by route
- **Minimal bundle** with tree-shaking

## 🌐 API Integration

Uses **Open Library API**:
- Search: `https://openlibrary.org/search.json`
- Book details: `https://openlibrary.org/works/{id}.json`

## 📝 Key Concepts Demonstrated

### React Patterns
✅ **Context API** - Global search state
✅ **Custom Hooks** - useBookDetail, useSearch
✅ **TypeScript** - Full type safety
✅ **React Router** - Client-side routing
✅ **React.memo** - Performance optimization

### Tailwind Techniques
✅ **Mobile-first** responsive design
✅ **Dark mode** support
✅ **Custom config** with brand colors
✅ **Zero custom CSS** - pure utilities
✅ **Accessibility** built-in

## 🎓 Learning Resources

- [Tailwind CSS Docs](https://tailwindcss.com)
- [React TypeScript](https://react-typescript-cheatsheet.netlify.app/)
- [Open Library API](https://openlibrary.org/developers/api)

## 📄 License

Educational project - MIT License

---

Built with ❤️ using modern SaaS design principles
