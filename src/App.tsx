import { Check, PackageSearch, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { AddToyModal } from './components/AddToyModal';
import { CartDrawer } from './components/CartDrawer';
import { FilterBar } from './components/FilterBar';
import { Header } from './components/Header';
import { ToyCard } from './components/ToyCard';
import { ToyDetailModal } from './components/ToyDetailModal';
import { CATEGORY_BACKDROPS, INITIAL_TOYS } from './data/toys';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { CartItem, NewToyInput, Toy, ToyFilterState, ViewMode } from './types/toy';
import { filterAndSortToys, slugify } from './utils/format';

const DEFAULT_FILTERS: ToyFilterState = {
  search: '',
  category: 'All',
  ageGroup: 'All',
  sort: 'featured',
  inStockOnly: false,
  wishlistOnly: false,
};

export default function App() {
  const [customToys, setCustomToys] = useLocalStorage<Toy[]>('wonderbox:custom-toys', []);
  const [cart, setCart] = useLocalStorage<CartItem[]>('wonderbox:cart', []);
  const [wishlist, setWishlist] = useLocalStorage<string[]>('wonderbox:wishlist', []);
  const [viewMode, setViewMode] = useLocalStorage<ViewMode>('wonderbox:view', 'grid');

  const [filters, setFilters] = useState<ToyFilterState>(DEFAULT_FILTERS);
  const [selectedToyId, setSelectedToyId] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const allToys = useMemo(() => [...customToys, ...INITIAL_TOYS], [customToys]);

  const visibleToys = useMemo(
    () => filterAndSortToys(allToys, filters, wishlist),
    [allToys, filters, wishlist],
  );

  const selectedToy = useMemo(
    () => allToys.find((t) => t.id === selectedToyId) ?? null,
    [allToys, selectedToyId],
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const inStockCount = useMemo(() => allToys.filter((t) => t.inStock).length, [allToys]);
  const avgRating = useMemo(() => {
    if (allToys.length === 0) return '0.0';
    return (allToys.reduce((s, t) => s + t.rating, 0) / allToys.length).toFixed(1);
  }, [allToys]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (message: string) => setToast(message);

  const getQtyInCart = (toyId: string) =>
    cart.find((item) => item.toyId === toyId)?.quantity ?? 0;

  const handleAddToCart = (toyId: string) => {
    const toy = allToys.find((t) => t.id === toyId);
    if (!toy || !toy.inStock) return;

    setCart((prev) => {
      const existing = prev.find((item) => item.toyId === toyId);
      if (existing) {
        if (existing.quantity >= toy.stockCount) return prev;
        return prev.map((item) =>
          item.toyId === toyId ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prev, { toyId, quantity: 1 }];
    });
    showToast(`Added ${toy.name} to bag`);
  };

  const handleUpdateQty = (toyId: string, quantity: number) => {
    const toy = allToys.find((t) => t.id === toyId);
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.toyId !== toyId));
      return;
    }
    const maxQty = toy ? toy.stockCount : quantity;
    setCart((prev) =>
      prev.map((item) =>
        item.toyId === toyId ? { ...item, quantity: Math.min(quantity, maxQty) } : item,
      ),
    );
  };

  const handleRemoveCartItem = (toyId: string) => {
    setCart((prev) => prev.filter((item) => item.toyId !== toyId));
  };

  const handleToggleWishlist = (toyId: string) => {
    const toy = allToys.find((t) => t.id === toyId);
    setWishlist((prev) => {
      const exists = prev.includes(toyId);
      if (toy) {
        showToast(exists ? `Removed ${toy.name} from saved` : `Saved ${toy.name}`);
      }
      return exists ? prev.filter((id) => id !== toyId) : [...prev, toyId];
    });
  };

  const handleAddToy = (input: NewToyInput) => {
    const id = `${slugify(input.name) || 'toy'}-${Date.now().toString(36)}`;
    const newToy: Toy = {
      id,
      sku: `WB-CST-${String(customToys.length + 1).padStart(3, '0')}`,
      name: input.name,
      brand: input.brand,
      category: input.category,
      ageGroup: input.ageGroup,
      price: input.price,
      originalPrice: input.originalPrice,
      rating: 5.0,
      reviewCount: 1,
      inStock: input.stockCount > 0,
      stockCount: input.stockCount,
      badge: input.badge,
      imageUrl: '',
      backdropColor: CATEGORY_BACKDROPS[input.category],
      description: input.description,
      features: input.features
        ? input.features
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : ['Added to your personal Wonderbox catalog'],
      materials: input.materials
        ? input.materials
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : ['Child-Safe Materials'],
      tags: [input.category.toLowerCase(), input.brand.toLowerCase()],
      isCustom: true,
    };

    setCustomToys((prev) => [newToy, ...prev]);
    setFilters(DEFAULT_FILTERS);
    showToast(`Added "${newToy.name}" to product list`);
  };

  const handleCheckout = () => {
    setCart([]);
    setCartOpen(false);
    showToast('Demo order placed! Thanks for exploring Wonderbox.');
  };

  const handleResetFilters = () => setFilters(DEFAULT_FILTERS);

  return (
    <div className="app-shell">
      <Header
        search={filters.search}
        onSearchChange={(search) => setFilters((f) => ({ ...f, search }))}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        wishlistOnly={filters.wishlistOnly}
        onToggleWishlistOnly={() => setFilters((f) => ({ ...f, wishlistOnly: !f.wishlistOnly }))}
        onOpenCart={() => setCartOpen(true)}
        onResetHome={handleResetFilters}
      />

      <main className="container">
        <section className="hero-strip">
          <div>
            <div className="hero-eyebrow">
              <Sparkles size={14} />
              Curated Play Catalog
            </div>
            <h1 className="hero-title">Toys Built to Spark Wonder</h1>
            <p className="hero-subtitle">
              Browse heirloom wooden sets, cuddly plush friends, STEM kits, and outdoor classics —
              filter by age or category, save favorites, and add custom toys right in the list.
            </p>
          </div>

          <div className="hero-stats" aria-label="Catalog highlights">
            <div className="stat-item">
              <span className="stat-value">{allToys.length}</span>
              <span className="stat-label">Toys</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-value">{inStockCount}</span>
              <span className="stat-label">In Stock</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-value">{avgRating}&#9733;</span>
              <span className="stat-label">Avg Rating</span>
            </div>
          </div>
        </section>

        <FilterBar
          filters={filters}
          totalCount={allToys.length}
          visibleCount={visibleToys.length}
          viewMode={viewMode}
          onCategoryChange={(category) => setFilters((f) => ({ ...f, category }))}
          onAgeGroupChange={(ageGroup) => setFilters((f) => ({ ...f, ageGroup }))}
          onSortChange={(sort) => setFilters((f) => ({ ...f, sort }))}
          onToggleInStock={() => setFilters((f) => ({ ...f, inStockOnly: !f.inStockOnly }))}
          onClearWishlist={() => setFilters((f) => ({ ...f, wishlistOnly: false }))}
          onClearSearch={() => setFilters((f) => ({ ...f, search: '' }))}
          onClearAll={handleResetFilters}
          onViewModeChange={setViewMode}
          onOpenAddModal={() => setAddModalOpen(true)}
        />

        {visibleToys.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <PackageSearch size={28} />
            </div>
            <h3>No toys match those filters</h3>
            <p>Try widening your search, switching age groups, or clearing active filters.</p>
            <button type="button" className="add-toy-btn" onClick={handleResetFilters}>
              Reset All Filters
            </button>
          </div>
        ) : (
          <section
            className={viewMode === 'grid' ? 'toys-grid' : 'toys-list'}
            aria-label="Toys product list"
          >
            {visibleToys.map((toy) => (
              <ToyCard
                key={toy.id}
                toy={toy}
                viewMode={viewMode}
                quantityInCart={getQtyInCart(toy.id)}
                isSaved={wishlist.includes(toy.id)}
                onSelect={(t) => setSelectedToyId(t.id)}
                onToggleSave={handleToggleWishlist}
                onAddToCart={handleAddToCart}
                onUpdateQty={handleUpdateQty}
              />
            ))}
          </section>
        )}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>&copy; 2026 Wonderbox Toys &middot; React + TypeScript Demo Catalog</span>
          <div className="footer-note">
            <span className="footer-badge">
              <ShieldCheck size={15} />
              Child-Safe Certified
            </span>
            <span className="footer-badge">
              <Truck size={15} />
              Free Shipping over $50
            </span>
          </div>
        </div>
      </footer>

      <ToyDetailModal
        toy={selectedToy}
        isSaved={selectedToy ? wishlist.includes(selectedToy.id) : false}
        quantityInCart={selectedToy ? getQtyInCart(selectedToy.id) : 0}
        onClose={() => setSelectedToyId(null)}
        onToggleSave={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        toys={allToys}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCart([])}
        onCheckout={handleCheckout}
      />

      <AddToyModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onAddToy={handleAddToy}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <Check size={16} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

