import { X } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { AGE_GROUPS, TOY_CATEGORIES } from '../data/toys';
import type { AgeGroup, NewToyInput, ToyBadge, ToyCategory } from '../types/toy';

interface AddToyModalProps {
  open: boolean;
  onClose: () => void;
  onAddToy: (input: NewToyInput) => void;
}

const DEFAULT_FORM = {
  name: '',
  brand: '',
  category: 'Building Sets' as ToyCategory,
  ageGroup: '3–5 yrs' as AgeGroup,
  price: '',
  originalPrice: '',
  stockCount: '10',
  badge: '' as '' | ToyBadge,
  description: '',
  materials: 'FSC Wood, Water-Based Paint',
  features: '',
};

export function AddToyModal({ open, onClose, onAddToy }: AddToyModalProps) {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsedPrice = Number(form.price);
    const parsedOriginal = form.originalPrice ? Number(form.originalPrice) : undefined;
    const parsedStock = Math.max(0, Math.floor(Number(form.stockCount)));

    if (!form.name.trim() || !form.brand.trim()) {
      setError('Please enter both a toy name and a brand.');
      return;
    }
    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      setError('Please enter a valid price greater than 0.');
      return;
    }
    if (parsedOriginal !== undefined && (!Number.isFinite(parsedOriginal) || parsedOriginal <= parsedPrice)) {
      setError('Original price must be higher than the current price.');
      return;
    }

    onAddToy({
      name: form.name.trim(),
      brand: form.brand.trim(),
      category: form.category,
      ageGroup: form.ageGroup,
      price: Number(parsedPrice.toFixed(2)),
      originalPrice: parsedOriginal ? Number(parsedOriginal.toFixed(2)) : undefined,
      stockCount: Number.isFinite(parsedStock) ? parsedStock : 10,
      badge: form.badge || undefined,
      description:
        form.description.trim() ||
        'Thoughtfully designed play item added directly to your Wonderbox catalog.',
      materials: form.materials.trim(),
      features: form.features.trim(),
    });

    setForm(DEFAULT_FORM);
    setError(null);
    onClose();
  };

  return (
    <div
      className="overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-toy-title"
      onClick={onClose}
    >
      <div className="modal-card narrow" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close form">
          <X size={18} />
        </button>

        <form className="form-modal-body" onSubmit={handleSubmit}>
          <h2 id="add-toy-title">Add New Toy</h2>
          <p className="form-modal-sub">
            Add a custom product to the catalog. It is saved automatically in your browser.
          </p>

          <div className="form-grid">
            <div className="form-field full">
              <label htmlFor="toy-name">Toy Name *</label>
              <input
                id="toy-name"
                type="text"
                placeholder="e.g. Harbor Wooden Sailboat"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="toy-brand">Brand *</label>
              <input
                id="toy-brand"
                type="text"
                placeholder="e.g. Looma Wood"
                value={form.brand}
                onChange={(e) => setForm((f) => ({ ...f, brand: e.target.value }))}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="toy-category">Category</label>
              <select
                id="toy-category"
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as ToyCategory }))}
              >
                {TOY_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="toy-age">Age Range</label>
              <select
                id="toy-age"
                value={form.ageGroup}
                onChange={(e) => setForm((f) => ({ ...f, ageGroup: e.target.value as AgeGroup }))}
              >
                {AGE_GROUPS.map((age) => (
                  <option key={age} value={age}>
                    {age}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="toy-badge">Badge (optional)</label>
              <select
                id="toy-badge"
                value={form.badge}
                onChange={(e) => setForm((f) => ({ ...f, badge: e.target.value as '' | ToyBadge }))}
              >
                <option value="">None</option>
                <option value="New">New</option>
                <option value="Bestseller">Bestseller</option>
                <option value="Sale">Sale</option>
                <option value="Limited">Limited</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="toy-price">Price (USD) *</label>
              <input
                id="toy-price"
                type="number"
                min="0.01"
                step="0.01"
                placeholder="29.99"
                value={form.price}
                onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="toy-original-price">Original Price (optional)</label>
              <input
                id="toy-original-price"
                type="number"
                min="0.01"
                step="0.01"
                placeholder="39.99"
                value={form.originalPrice}
                onChange={(e) => setForm((f) => ({ ...f, originalPrice: e.target.value }))}
              />
            </div>

            <div className="form-field">
              <label htmlFor="toy-stock">Stock Count</label>
              <input
                id="toy-stock"
                type="number"
                min="0"
                step="1"
                value={form.stockCount}
                onChange={(e) => setForm((f) => ({ ...f, stockCount: e.target.value }))}
              />
            </div>

            <div className="form-field">
              <label htmlFor="toy-materials">Materials (comma separated)</label>
              <input
                id="toy-materials"
                type="text"
                placeholder="Solid Birch, Cotton Sail"
                value={form.materials}
                onChange={(e) => setForm((f) => ({ ...f, materials: e.target.value }))}
              />
            </div>

            <div className="form-field full">
              <label htmlFor="toy-desc">Description</label>
              <textarea
                id="toy-desc"
                placeholder="Short story about what makes this toy special..."
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              />
            </div>

            <div className="form-field full">
              <label htmlFor="toy-features">Highlights (comma separated)</label>
              <input
                id="toy-features"
                type="text"
                placeholder="Floats in bath water, Smooth rounded mast, Eco finish"
                value={form.features}
                onChange={(e) => setForm((f) => ({ ...f, features: e.target.value }))}
              />
            </div>
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="form-actions">
            <button type="button" className="pill-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="add-toy-btn">
              Add to Product List
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

