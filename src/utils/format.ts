import type { Toy, ToyFilterState } from '../types/toy';

export const FREE_SHIPPING_THRESHOLD = 50;

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
}

export function getDiscountPercent(price: number, originalPrice?: number): number | null {
  if (!originalPrice || originalPrice <= price) {
    return null;
  }
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function filterAndSortToys(
  toys: Toy[],
  filters: ToyFilterState,
  wishlistIds: string[],
): Toy[] {
  const query = filters.search.trim().toLowerCase();

  const filtered = toys.filter((toy) => {
    if (filters.category !== 'All' && toy.category !== filters.category) {
      return false;
    }
    if (filters.ageGroup !== 'All' && toy.ageGroup !== filters.ageGroup) {
      return false;
    }
    if (filters.inStockOnly && !toy.inStock) {
      return false;
    }
    if (filters.wishlistOnly && !wishlistIds.includes(toy.id)) {
      return false;
    }
    if (query) {
      const searchable = [
        toy.name,
        toy.brand,
        toy.category,
        toy.ageGroup,
        toy.sku,
        toy.description,
        ...toy.tags,
        ...toy.materials,
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(query)) {
        return false;
      }
    }
    return true;
  });

  const sorted = [...filtered];
  switch (filters.sort) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'rating-desc':
      sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
      break;
    case 'name-asc':
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => {
        const score = (t: Toy) =>
          (t.isCustom ? 5 : 0) +
          (t.badge === 'Bestseller' ? 4 : t.badge === 'New' ? 3 : t.badge === 'Sale' ? 2 : 0) +
          (t.inStock ? 1 : -2);
        return score(b) - score(a) || b.rating - a.rating;
      });
      break;
  }

  return sorted;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

