import { Heart, Minus, Plus, ShoppingBag, Star, ToyBrick } from 'lucide-react';
import type { Toy, ViewMode } from '../types/toy';
import { formatCurrency, getDiscountPercent } from '../utils/format';

interface ToyCardProps {
  toy: Toy;
  viewMode: ViewMode;
  quantityInCart: number;
  isSaved: boolean;
  onSelect: (toy: Toy) => void;
  onToggleSave: (toyId: string) => void;
  onAddToCart: (toyId: string) => void;
  onUpdateQty: (toyId: string, quantity: number) => void;
}

function getBadgeClass(badge?: Toy['badge']): string {
  switch (badge) {
    case 'Bestseller':
      return 'badge badge-bestseller';
    case 'New':
      return 'badge badge-new';
    case 'Sale':
      return 'badge badge-sale';
    case 'Limited':
      return 'badge badge-limited';
    default:
      return 'badge';
  }
}

export function ToyCard({
  toy,
  viewMode,
  quantityInCart,
  isSaved,
  onSelect,
  onToggleSave,
  onAddToCart,
  onUpdateQty,
}: ToyCardProps) {
  const discount = getDiscountPercent(toy.price, toy.originalPrice);

  return (
    <article className={`toy-card ${viewMode}`}>
      <div style={{ position: 'relative', flexShrink: 0 }}>
        <button
          type="button"
          className="toy-media"
          style={{ backgroundColor: toy.backdropColor }}
          onClick={() => onSelect(toy)}
          aria-label={`View details for ${toy.name}`}
        >
          {toy.imageUrl ? (
            <img src={toy.imageUrl} alt={toy.name} className="toy-img" loading="lazy" />
          ) : (
            <div className="toy-img-placeholder" aria-hidden="true">
              <ToyBrick size={42} strokeWidth={1.5} />
            </div>
          )}
        </button>

        <div className="badge-stack">
          {!toy.inStock && <span className="badge badge-out">Out of Stock</span>}
          {toy.inStock && toy.badge && (
            <span className={getBadgeClass(toy.badge)}>{toy.badge}</span>
          )}
          {toy.inStock && discount !== null && (
            <span className="badge badge-sale">-{discount}%</span>
          )}
        </div>

        <button
          type="button"
          className={`wishlist-btn ${isSaved ? 'saved' : ''}`}
          onClick={() => onToggleSave(toy.id)}
          aria-label={isSaved ? `Remove ${toy.name} from saved` : `Save ${toy.name}`}
          aria-pressed={isSaved}
        >
          <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="toy-body">
        <div className="toy-meta-row">
          <span>{toy.brand}</span>
          <span className="age-tag">{toy.ageGroup}</span>
        </div>

        <button type="button" className="toy-title-btn" onClick={() => onSelect(toy)}>
          {toy.name}
        </button>

        {viewMode === 'list' && <p className="toy-excerpt">{toy.description}</p>}

        <div className="toy-rating" aria-label={`Rated ${toy.rating} out of 5 from ${toy.reviewCount} reviews`}>
          <Star size={14} className="star-icon" fill="currentColor" aria-hidden="true" />
          <strong>{toy.rating.toFixed(1)}</strong>
          <span>({toy.reviewCount})</span>
        </div>

        <div className="toy-footer">
          <div className="price-group">
            <span className="price-current">{formatCurrency(toy.price)}</span>
            {toy.originalPrice && (
              <span className="price-original">{formatCurrency(toy.originalPrice)}</span>
            )}
          </div>

          {!toy.inStock ? (
            <button type="button" className="add-btn" disabled>
              Sold Out
            </button>
          ) : quantityInCart > 0 ? (
            <div className="qty-stepper" aria-label={`Quantity for ${toy.name}`}>
              <button
                type="button"
                onClick={() => onUpdateQty(toy.id, quantityInCart - 1)}
                aria-label={`Decrease quantity of ${toy.name}`}
              >
                <Minus size={14} />
              </button>
              <span>{quantityInCart}</span>
              <button
                type="button"
                onClick={() => onUpdateQty(toy.id, quantityInCart + 1)}
                disabled={quantityInCart >= toy.stockCount}
                aria-label={`Increase quantity of ${toy.name}`}
              >
                <Plus size={14} />
              </button>
            </div>
          ) : (
            <button type="button" className="add-btn" onClick={() => onAddToCart(toy.id)}>
              <ShoppingBag size={14} />
              Add
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

