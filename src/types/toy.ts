export type ToyCategory =
  | 'Building Sets'
  | 'Plush & Soft'
  | 'Educational'
  | 'Vehicles'
  | 'Dolls & Figures'
  | 'Games & Puzzles'
  | 'Outdoor Play';

export type AgeGroup = '0–2 yrs' | '3–5 yrs' | '6–8 yrs' | '9+ yrs';

export type ToyBadge = 'Bestseller' | 'New' | 'Sale' | 'Limited';

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'rating-desc'
  | 'name-asc';

export type ViewMode = 'grid' | 'list';

export interface Toy {
  id: string;
  sku: string;
  name: string;
  brand: string;
  category: ToyCategory;
  ageGroup: AgeGroup;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount: number;
  badge?: ToyBadge;
  imageUrl: string;
  backdropColor: string;
  description: string;
  features: string[];
  materials: string[];
  tags: string[];
  isCustom?: boolean;
}

export interface CartItem {
  toyId: string;
  quantity: number;
}

export interface ToyFilterState {
  search: string;
  category: ToyCategory | 'All';
  ageGroup: AgeGroup | 'All';
  sort: SortOption;
  inStockOnly: boolean;
  wishlistOnly: boolean;
}

export interface NewToyInput {
  name: string;
  brand: string;
  category: ToyCategory;
  ageGroup: AgeGroup;
  price: number;
  originalPrice?: number;
  stockCount: number;
  description: string;
  materials: string;
  features: string;
  badge?: ToyBadge;
}

