import { Check, Heart, ShoppingBag, Star, ToyBrick, X } from 'lucide-react';
import { useEffect } from 'react';
import type { Toy } from '../types/toy';
import { formatCurrency, getDiscountPercent } from '../utils/format';

interface ToyDetailModalProps {
  toy: Toy | null;
  isSaved: boolean;
  quantityInCart: number;
  onClose: () => void;
  onToggleSave: (toyId: string) => void;
  onAddToCart: (toyId: string) => void;
}

export function ToyDetailModal({
  toy,
  isSaved,
  quantityInCart,
  onClose,
  onToggleSave,
  onAddToCart,
}: ToyDetailModalProps) {
  useEffect(() => {
    if (!toy) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [toy, onClose]);

  if (!toy) return null;

  const discount = getDiscountPercent(toy.price, toy.originalPrice);

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close details">
          <X size={18} />
        </button>

        <div className="detail-grid">
          <div className="detail-media" style={{ backgroundColor: toy.backdropColor }}>
            {toy.imageUrl ? (
              <img src={toy.imageUrl} alt={toy.name} />
            ) : (
              <ToyBrick size={72} strokeWidth={1.3} color="#8a8277" />
            )}
          </div>

          <div className="detail-content">
            <div className="detail-brand-row">
              <span>{toy.brand}</span>
              <span>&middot;</span>
              <span>{toy.category}</span>
              <span className="age-tag">{toy.ageGroup}</span>
            </div>

            <h2 id="detail-modal-title" className="detail-title">
              {toy.name}
            </h2>

            <div className="toy-rating">
              <Star size={15} className="star-icon" fill="currentColor" aria-hidden="true" />
              <strong>{toy.rating.toFixed(1)}</strong>
              <span>({toy.reviewCount} verified reviews)</span>
            </div>

            <div className="detail-price-row">
              <div className="price-group">
                <span className="detail-price">{formatCurrency(toy.price)}</span>
                {toy.originalPrice && (
                  <span className="price-original">{formatCurrency(toy.originalPrice)}</span>
                )}
                {discount !== null && <span className="badge badge-sale">Save {discount}%</span>}
              </div>

              <span className={`stock-pill ${toy.inStock ? 'in' : 'out'}`}>
                {toy.inStock ? `In Stock (${toy.stockCount})` : 'Out of Stock'}
              </span>
            </div>

            <p className="detail-description">{toy.description}</p>

            {toy.features.length > 0 && (
              <div>
                <h3 className="detail-subtitle">Highlights</h3>
                <ul className="feature-list">
                  {toy.features.map((feat) => (
                    <li key={feat}>
                      <Check size={15} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {toy.materials.length > 0 && (
              <div>
                <h3 className="detail-subtitle">Materials &amp; Safety</h3>
                <div className="material-tags">
                  {toy.materials.map((mat) => (
                    <span key={mat} className="material-tag">
                      {mat}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="sku-line">SKU: {toy.sku}</div>

            <div className="detail-actions">
              <button
                type="button"
                className="detail-add-btn"
                disabled={!toy.inStock || quantityInCart >= toy.stockCount}
                onClick={() => onAddToCart(toy.id)}
              >
                <ShoppingBag size={17} />
                {!toy.inStock
                  ? 'Currently Sold Out'
                  : quantityInCart >= toy.stockCount
                    ? 'Max Stock in Bag'
                    : quantityInCart > 0
                      ? `Add Another (${quantityInCart} in bag)`
                      : 'Add to Bag'}
              </button>

              <button
                type="button"
                className={`detail-wish-btn ${isSaved ? 'saved' : ''}`}
                onClick={() => onToggleSave(toy.id)}
                aria-label={isSaved ? 'Remove from saved' : 'Save toy'}
                aria-pressed={isSaved}
              >
                <Heart size={18} fill={isSaved ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

