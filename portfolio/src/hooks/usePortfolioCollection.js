import { useEffect, useState } from 'react';
import { portfolioApi } from '../api/portfolioApi';

export function usePortfolioCollection(collection, fallback) {
  const [items, setItems] = useState(fallback);

  useEffect(() => {
    let active = true;
    portfolioApi
      .list(collection)
      .then((savedItems) => {
        if (active) setItems(savedItems);
      })
      .catch((error) => {
        console.error(`Unable to load ${collection}:`, error);
      });

    return () => {
      active = false;
    };
  }, [collection]);

  return items;
}
