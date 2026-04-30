import { createContext, useContext, useState } from 'react';

const RecentlyViewedContext = createContext();

export function RecentlyViewedProvider({ children }) {
  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    const stored = localStorage.getItem('shoptera_recently_viewed');
    return stored ? JSON.parse(stored) : [];
  });

  const addRecentlyViewed = (product) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p.id !== product.id);
      const updated = [product, ...filtered].slice(0, 10);
      localStorage.setItem('shoptera_recently_viewed', JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <RecentlyViewedContext.Provider value={{ recentlyViewed, addRecentlyViewed }}>
      {children}
    </RecentlyViewedContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useRecentlyViewed() {
  return useContext(RecentlyViewedContext);
}
