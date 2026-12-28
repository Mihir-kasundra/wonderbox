import { CheckCircle2, LayoutGrid, List, Plus, X } from 'lucide-react';
import { AGE_GROUPS, TOY_CATEGORIES } from '../data/toys';
import type { AgeGroup, SortOption, ToyCategory, ToyFilterState, ViewMode } from '../types/toy';

interface FilterBarProps {
  filters: ToyFilterState;
  totalCount: number;
  visibleCount: number;
  viewMode: ViewMode;
  onCategoryChange: (category: ToyCategory | 'All') => void;
  onAgeGroupChange: (ageGroup: AgeGroup | 'All') => void;
  onSortChange: (sort: SortOption) => void;
  onToggleInStock: () => void;
  onClearWishlist: () => void;
  onClearSearch: () => void;
  onClearAll: () => void;
  onViewModeChange: (mode: ViewMode) => void;
  onOpenAddModal: () => void;
}

export function FilterBar({
  filters,
  totalCount,
  visibleCount,
  viewMode,
  onCategoryChange,
  onAgeGroupChange,
  onSortChange,
  onToggleInStock,
  onClearWishlist,
  onClearSearch,
  onClearAll,
  onViewModeChange,
  onOpenAddModal,
}: FilterBarProps) {
  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.category !== 'All' ||
    filters.ageGroup !== 'All' ||
    filters.inStockOnly ||
    filters.wishlistOnly;

  return (
    <section className="filter-section" aria-label="Filter and sort toys">
      <div className="category-pills" role="tablist" aria-label="Toy categories">
        <button
          type="button"
          role="tab"
          aria-selected={filters.category === 'All'}
          className={`pill-btn ${filters.category === 'All' ? 'active' : ''}`}
          onClick={() => onCategoryChange('All')}
        >
          All Toys
        </button>
        {TOY_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={filters.category === category}
            className={`pill-btn ${filters.category === category ? 'active' : ''}`}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="controls-row">
        <div className="controls-left">
          <div className="select-wrap">
            <label htmlFor="age-select" className="select-label">
              Age
            </label>
            <select
              id="age-select"
              className="control-select"
              value={filters.ageGroup}
              onChange={(e) => onAgeGroupChange(e.target.value as AgeGroup | 'All')}
            >
              <option value="All">All Ages</option>
              {AGE_GROUPS.map((age) => (
                <option key={age} value={age}>
                  {age}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className={`toggle-chip ${filters.inStockOnly ? 'active' : ''}`}
            aria-pressed={filters.inStockOnly}
            onClick={onToggleInStock}
          >
            <CheckCircle2 size={15} />
            In Stock Only
          </button>
        </div>

        <div className="controls-right">
          <div className="select-wrap">
            <label htmlFor="sort-select" className="select-label">
              Sort
            </label>
            <select
              id="sort-select"
              className="control-select"
              value={filters.sort}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Top Rated</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>

          <div className="view-toggle" role="group" aria-label="View layout">
            <button
              type="button"
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => onViewModeChange('grid')}
              aria-label="Grid view"
              aria-pressed={viewMode === 'grid'}
            >
              <LayoutGrid size={16} />
            </button>
            <button
              type="button"
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => onViewModeChange('list')}
              aria-label="List view"
              aria-pressed={viewMode === 'list'}
            >
              <List size={16} />
            </button>
          </div>

          <button type="button" className="add-toy-btn" onClick={onOpenAddModal}>
            <Plus size={16} />
            Add Toy
          </button>
        </div>
      </div>

      <div className="results-meta">
        <span>
          Showing <strong>{visibleCount}</strong> of <strong>{totalCount}</strong> toys
        </span>

        {hasActiveFilters && (
          <div className="active-chips">
            {filters.search.trim() && (
              <span className="filter-chip">
                &ldquo;{filters.search.trim()}&rdquo;
                <button type="button" onClick={onClearSearch} aria-label="Remove search filter">
                  <X size={12} />
                </button>
              </span>
            )}
            {filters.category !== 'All' && (
              <span className="filter-chip">
                {filters.category}
                <button
                  type="button"
                  onClick={() => onCategoryChange('All')}
                  aria-label="Remove category filter"
                >
                  <X size={12} />
                </button>
              </span>
            )}
            {filters.ageGroup !== 'All' && (
              <span className="filter-chip">
                {filters.ageGroup}
                <button
                  type="button"
                  onClick={() => onAgeGroupChange('All')}
                  aria-label="Remove age filter"
                >
                  <X size={12} />
                </button>
              </span>
            )}
            {filters.inStockOnly && (
              <span className="filter-chip">
                In Stock
                <button
                  type="button"
                  onClick={onToggleInStock}
                  aria-label="Remove in stock filter"
                >
                  <X size={12} />
                </button>
              </span>
            )}
            {filters.wishlistOnly && (
              <span className="filter-chip">
                Saved
                <button
                  type="button"
                  onClick={onClearWishlist}
                  aria-label="Remove saved filter"
                >
                  <X size={12} />
                </button>
              </span>
            )}
            <button type="button" className="clear-link" onClick={onClearAll}>
              Clear all
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

