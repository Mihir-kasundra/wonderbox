import { Minus, Plus, ShoppingBag, ToyBrick, Trash2, Truck, X } from 'lucide-react';
import { useEffect } from 'react';
import type { CartItem, Toy } from '../types/toy';
import { FREE_SHIPPING_THRESHOLD, formatCurrency } from '../utils/format';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  toys: Toy[];
  onClose: () => void;
  onUpdateQty: (toyId: string, quantity: number) => void;
  onRemoveItem: (toyId: string) => void;
  onClearCart: () => void;
  onCheckout: () => void;
}

export function CartDrawer({
  open,
  items,
  toys,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onCheckout,
}: CartDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const populated = items
    .map((item) => {
      const toy = toys.find((t) => t.id === item.toyId);
      return toy ? { item, toy } : null;
    })
    .filter((entry): entry is { item: CartItem; toy: Toy } => entry !== null);

  const subtotal = populated.reduce((sum, entry) => sum + entry.toy.price * entry.item.quantity, 0);
  const remainingForFreeShip = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shipping = subtotal === 0 || remainingForFreeShip === 0 ? 0 : 6.95;
  const total = subtotal + shipping;
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div
      className="overlay drawer-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={onClose}
    >
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2 id="cart-drawer-title">
            <ShoppingBag size={20} />
            Your Bag
          </h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close bag">
            <X size={18} />
          </button>
        </div>

        <div className="shipping-meter">
          <p>
            <Truck size={15} />
            {remainingForFreeShip === 0 && subtotal > 0
              ? 'You unlocked free standard shipping!'
              : `Add ${formatCurrency(remainingForFreeShip)} more for free shipping`}
          </p>
          <div className="meter-track" aria-hidden="true">
            <div className="meter-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {populated.length === 0 ? (
          <div className="cart-empty">
            <ShoppingBag size={42} strokeWidth={1.4} color="#8a8277" />
            <strong>Your bag is empty</strong>
            <span>Explore our toys and add a few favorites to get started.</span>
          </div>
        ) : (
          <>
            <div className="drawer-body">
              {populated.map(({ item, toy }) => (
                <div key={toy.id} className="cart-item">
                  <div className="cart-thumb" style={{ backgroundColor: toy.backdropColor }}>
                    {toy.imageUrl ? (
                      <img src={toy.imageUrl} alt={toy.name} />
                    ) : (
                      <div className="toy-img-placeholder">
                        <ToyBrick size={24} />
                      </div>
                    )}
                  </div>

                  <div className="cart-item-info">
                    <div className="cart-item-name">{toy.name}</div>
                    <div className="cart-item-sub">
                      {toy.brand} &middot; {toy.ageGroup}
                    </div>
                    <div className="cart-item-bottom">
                      <div className="qty-stepper">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(toy.id, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${toy.name}`}
                        >
                          <Minus size={13} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(toy.id, item.quantity + 1)}
                          disabled={item.quantity >= toy.stockCount}
                          aria-label={`Increase quantity of ${toy.name}`}
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <strong>{formatCurrency(toy.price * item.quantity)}</strong>

                      <button
                        type="button"
                        className="cart-remove"
                        onClick={() => onRemoveItem(toy.id)}
                        aria-label={`Remove ${toy.name} from bag`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="drawer-footer">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : formatCurrency(shipping)}</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
              <button type="button" className="checkout-btn" onClick={onCheckout}>
                Place Demo Order &middot; {formatCurrency(total)}
              </button>
              <button type="button" className="clear-link" onClick={onClearCart}>
                Clear bag
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

