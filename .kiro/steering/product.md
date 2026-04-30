# Product: Shoptera

Shoptera is a frontend e-commerce web application targeting fashion and lifestyle shoppers. It presents a curated catalog of products across categories including clothing, footwear, jewellery, bags, beauty/skincare, perfumes, watches, sunglasses, and home appliances.

## Core User Flows
- **Authentication**: Users must log in (or sign up) before accessing the store. Auth is simulated with localStorage persistence.
- **Browse**: Home page shows category cards; clicking navigates to a filtered product grid.
- **Cart**: A slide-in cart panel lets users add, adjust quantity, and remove items. Cart state persists in localStorage.
- **Wishlist**: Users can save products to a wishlist (also localStorage-persisted).

## Key Characteristics
- All data is static/mock — there is no backend or API. Product and category data lives in `src/data/mockData.js`.
- Auth is simulated (any email + password ≥ 6 chars succeeds).
- The app is fully client-side with no server-side rendering.
- Design aesthetic: glassmorphism UI with a pink/rose accent palette and the "Outfit" Google Font.
