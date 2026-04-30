# Project Structure

```
src/
├── main.jsx              # App entry point
├── App.jsx               # Root component: routing, auth guard, provider composition
├── index.css             # Global styles, CSS variables, utility classes
├── App.css               # App-level layout styles
│
├── components/           # Reusable UI components
│   ├── Navbar.jsx / .css
│   ├── Cart.jsx / .css   # Slide-in cart panel
│   └── ProductCard.jsx / .css
│
├── pages/                # Route-level components (one per route)
│   ├── Home.jsx / .css   # Category grid landing page
│   ├── Category.jsx / .css  # Filtered product listing
│   └── Login.jsx / .css
│
├── context/              # React Context providers + custom hooks
│   ├── AuthContext.jsx
│   ├── CartContext.jsx
│   ├── WishlistContext.jsx
│   ├── OrderContext.jsx
│   └── RecentlyViewedContext.jsx
│
└── data/
    └── mockData.js       # All static product/category data
```

## Conventions

- **File co-location**: Every component or page has its CSS file in the same folder.
- **One context per domain**: Auth, Cart, Wishlist, Orders, and RecentlyViewed each have their own context file exporting a `Provider` and a `use<Domain>` hook.
- **Pages vs Components**: Pages map 1:1 to routes and are placed in `src/pages/`. Shared UI pieces go in `src/components/`.
- **Data**: All mock data (products, categories, banners) is exported from `src/data/mockData.js`. Add new data there; do not inline data in components.
- **Routing**: Routes are defined in `App.jsx`. All routes except `/login` are wrapped in `ProtectedRoute`.
- **Provider nesting**: Providers are composed in `App.jsx`. When adding a new context, wrap it there.
- **No barrel files**: Import directly from the source file (e.g. `../context/CartContext`).
