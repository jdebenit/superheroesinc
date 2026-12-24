import React, { useEffect, useState } from 'react';
import './CatalogList.css';

export type CatalogViewMode = 'grid' | 'table';

export const normalizeSearchText = (text: string): string =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

export function toggleMultiFilter(
  current: string[],
  value: string,
  allValue = 'Todos',
): string[] {
  if (value === allValue) {
    return [allValue];
  }

  let next = current.filter((item) => item !== allValue);
  if (next.includes(value)) {
    next = next.filter((item) => item !== value);
  } else {
    next = [...next, value];
  }

  return next.length === 0 ? [allValue] : next;
}

export function useCatalogSearchQuery(): [
  string,
  React.Dispatch<React.SetStateAction<string>>,
] {
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('q') || params.get('search');
      if (q) setSearchTerm(q);
    }
  }, []);

  return [searchTerm, setSearchTerm];
}

export interface CatalogFilterOption {
  value: string;
  label: string;
}

export interface CatalogFilterGroup {
  label: string;
  options: (string | CatalogFilterOption)[];
  selected: string[];
  onToggle: (value: string) => void;
  buttonVariant?: 'default' | 'type';
}

interface CatalogControlsProps {
  filters: CatalogFilterGroup[];
  searchTerm: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder: string;
  viewMode: CatalogViewMode;
  onViewModeChange: (mode: CatalogViewMode) => void;
  extraViewControls?: React.ReactNode;
  belowControls?: React.ReactNode;
}

export const CatalogControls: React.FC<CatalogControlsProps> = ({
  filters,
  searchTerm,
  onSearchChange,
  searchPlaceholder,
  viewMode,
  onViewModeChange,
  extraViewControls,
  belowControls,
}) => {
  return (
    <div className="catalog-controls">
      <div className="catalog-filters-primary">
        {filters.map((group) => (
          <div key={group.label} className="catalog-filter-group">
            <span className="catalog-filter-label">{group.label}</span>
            <div className="catalog-filter-buttons">
              {group.options.map((opt) => {
                const value = typeof opt === 'string' ? opt : opt.value;
                const label = typeof opt === 'string' ? opt : opt.label;
                const isActive = group.selected.includes(value);
                const variantClass =
                  group.buttonVariant === 'type' ? 'variant-type' : '';

                return (
                  <button
                    key={value}
                    type="button"
                    className={`catalog-filter-button ${variantClass} ${isActive ? 'active' : ''}`}
                    onClick={() => group.onToggle(value)}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        <div className="catalog-search-row">
          <input
            type="text"
            placeholder={searchPlaceholder}
            className="catalog-search-input"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </div>

      <div className={`catalog-view-controls ${extraViewControls ? 'has-extra' : ''}`}>
        <div className="catalog-view-toggles">
          <button
            type="button"
            className={`catalog-view-button ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => onViewModeChange('grid')}
            title="Vista en Cuadrícula"
            aria-label="Vista en Cuadrícula"
          >
            ⊞
          </button>
          <button
            type="button"
            className={`catalog-view-button ${viewMode === 'table' ? 'active' : ''}`}
            onClick={() => onViewModeChange('table')}
            title="Vista en Tabla"
            aria-label="Vista en Tabla"
          >
            ≡
          </button>
        </div>
        {extraViewControls}
      </div>

      {belowControls}
    </div>
  );
};

interface CatalogInfoButtonProps {
  onClick: () => void;
  hasDetails?: boolean;
  size?: 'card' | 'table';
  title: string;
  ariaLabel: string;
}

export const CatalogInfoButton: React.FC<CatalogInfoButtonProps> = ({
  onClick,
  hasDetails = true,
  size = 'card',
  title,
  ariaLabel,
}) => {
  const iconSize = size === 'table' ? 14 : 16;
  const classes = [
    'catalog-info-button',
    size === 'table' ? 'table-info-btn' : '',
    hasDetails ? 'has-details' : 'book-only',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={classes}
      onClick={onClick}
      title={title}
      aria-label={ariaLabel}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={iconSize}
        height={iconSize}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    </button>
  );
};
