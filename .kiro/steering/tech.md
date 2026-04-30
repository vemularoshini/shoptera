# Tech Stack

## Core
- **Framework**: React 19 (JSX, no TypeScript)
- **Build Tool**: Vite 8
- **Routing**: React Router DOM v7
- **Icons**: lucide-react

## Styling
- Plain CSS files co-located with components/pages (no CSS-in-JS, no Tailwind)
- Global CSS variables defined in `src/index.css` under `:root`
- Glassmorphism utility class `.glass-panel` available globally
- Utility classes (`.btn`, `.btn-primary`, `.btn-icon`, `.input-field`, `.container`, `.page-wrapper`, `.grid-container`, `.animate-fade-in`) defined globally — use them before writing custom CSS

## State Management
- React Context API only — no Redux or external state library
- Each domain has its own context + provider in `src/context/`
- Custom hooks (`useAuth`, `useCart`, `useWishlist`, etc.) are the access pattern — never consume context directly

## Persistence
- `localStorage` for auth session, cart, wishlist, and recently viewed
- Keys are namespaced with `shoptera_` prefix (e.g. `shoptera_user`, `shoptera_cart`)

## Linting
- ESLint with `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh`
- Config in `eslint.config.js` (flat config format)

## Common Commands

```bash
npm run dev       # Start dev server (Vite HMR)
npm run build     # Production build → dist/
npm run preview   # Preview production build locally
npm run lint      # Run ESLint
```

## No Test Framework
There is currently no test setup in this project.
