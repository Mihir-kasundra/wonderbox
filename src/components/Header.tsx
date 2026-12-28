import { Heart, Search, ShoppingBag, ToyBrick, X } from 'lucide-react';

interface HeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  cartCount: number;
  wishlistCount: number;
  wishlistOnly: boolean;
  onToggleWishlistOnly: () => void;
  onOpenCart: () => void;
  onResetHome: () => void;
}

export function Header({
  search,
  onSearchChange,
  cartCount,
  wishlistCount,
  wishlistOnly,
  onToggleWishlistOnly,
  onOpenCart,
  onResetHome,
}: HeaderProps) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <button type="button" className="brand" onClick={onResetHome} aria-label="Wonderbox home">
          <span className="brand-mark" aria-hidden="true">
            <ToyBrick size={22} />
          </span>
          <span className="brand-text">
            <span className="brand-name">Wonderbox</span>
            <span className="brand-tagline">Toys &amp; Play Goods</span>
          </span>
        </button>

        <div className="search-wrap" role="search">
          <Search size={17} className="search-icon" aria-hidden="true" />
          <label htmlFor="toy-search" className="sr-only">
            Search toys
          </label>
          <input
            id="toy-search"
            type="search"
            className="search-input"
            placeholder="Search toys, brands, ages, or materials..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {search && (
            <button
              type="button"
              className="search-clear"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="header-actions">
          <button
            type="button"
            className={`icon-pill-btn ${wishlistOnly ? 'active' : ''}`}
            onClick={onToggleWishlistOnly}
            aria-pressed={wishlistOnly}
            aria-label={`Saved toys (${wishlistCount})`}
          >
            <Heart size={17} fill={wishlistOnly ? 'currentColor' : 'none'} />
            <span className="btn-label-desktop">Saved</span>
            {wishlistCount > 0 && <span className="count-badge">{wishlistCount}</span>}
          </button>

          <button
            type="button"
            className="icon-pill-btn primary"
            onClick={onOpenCart}
            aria-label={`Open shopping bag (${cartCount} items)`}
          >
            <ShoppingBag size={17} />
            <span className="btn-label-desktop">Bag</span>
            <span className="count-badge">{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

