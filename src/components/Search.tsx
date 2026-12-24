import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import Logger from '../utils/Logger';
import './Search.css';

interface SearchResult {
  title: string;
  description: string;
  url: string;
  category: string;
  type: string;
  source?: string;
  alias?: string;
}

interface NormalizedSearchResult extends SearchResult {
  _normTitle: string;
  _normDesc: string;
  _normAlias: string;
}

interface SearchProps {
  mode?: 'dropdown' | 'page';
}

function normalizeText(value: string = ''): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

const Search: React.FC<SearchProps> = ({ mode = 'dropdown' }) => {
  const isPageMode = mode === 'page';
  const [query, setQuery] = useState('');
  const [allMatches, setAllMatches] = useState<NormalizedSearchResult[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [isOpen, setIsOpen] = useState(false);
  const [searchIndex, setSearchIndex] = useState<NormalizedSearchResult[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const hasRequestedIndex = useRef(false);
  const hasInitializedFromUrl = useRef(false);

  const ensureIndexLoaded = useCallback(() => {
    if (hasRequestedIndex.current) return;
    hasRequestedIndex.current = true;

    fetch('/search-index.json')
      .then(res => res.json())
      .then((data: SearchResult[]) => {
        const preNormalized: NormalizedSearchResult[] = data.map(item => ({
          ...item,
          _normTitle: normalizeText(item.title),
          _normDesc: normalizeText(item.description),
          _normAlias: normalizeText(item.alias || ''),
        }));
        setSearchIndex(preNormalized);
      })
      .catch(err => {
        hasRequestedIndex.current = false;
        Logger.error('Error loading search index:', err);
      });
  }, []);

  // In page mode, initialize query from ?q= URL param and load index immediately
  useEffect(() => {
    if (!isPageMode) return;
    ensureIndexLoaded();

    const params = new URLSearchParams(window.location.search);
    const urlQuery = params.get('q') || '';
    if (urlQuery) {
      setQuery(urlQuery);
    }
    hasInitializedFromUrl.current = true;
  }, [isPageMode, ensureIndexLoaded]);

  // Keep ?q= in sync with query in page mode
  useEffect(() => {
    if (!isPageMode || !hasInitializedFromUrl.current) return;

    const url = new URL(window.location.href);
    const trimmed = query.trim();
    if (trimmed) {
      url.searchParams.set('q', trimmed);
    } else {
      url.searchParams.delete('q');
    }
    window.history.replaceState({}, '', url.toString());
  }, [isPageMode, query]);

  // Close dropdown when clicking outside & handle global Ctrl+K / '/' shortcut
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!isPageMode && searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      // If a page-mode search exists on the page, let it own the global shortcut
      if (!isPageMode && document.querySelector('[data-search-mode="page"]')) {
        return;
      }

      const isCtrlK = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k';
      const target = event.target as HTMLElement | null;
      const isEditable =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        Boolean(target?.isContentEditable);

      if (isCtrlK || (event.key === '/' && !isEditable)) {
        event.preventDefault();
        ensureIndexLoaded();
        inputRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleGlobalKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleGlobalKeyDown);
    };
  }, [ensureIndexLoaded, isPageMode]);

  // Search function using pre-normalized index fields
  const performSearch = useCallback(
    (searchQuery: string) => {
      if (!searchQuery.trim()) {
        setAllMatches([]);
        setSelectedCategory('Todos');
        setIsOpen(false);
        return;
      }

      const normalizedQuery = normalizeText(searchQuery.trim());

      const filtered = searchIndex.filter(
        item =>
          item._normTitle.includes(normalizedQuery) ||
          item._normDesc.includes(normalizedQuery) ||
          item._normAlias.includes(normalizedQuery)
      );

      // Sort by relevance (title matches first)
      const sorted = filtered.sort((a, b) => {
        const aInTitle = a._normTitle.includes(normalizedQuery);
        const bInTitle = b._normTitle.includes(normalizedQuery);

        if (aInTitle && !bInTitle) return -1;
        if (!aInTitle && bInTitle) return 1;
        return 0;
      });

      setAllMatches(sorted);
      setIsOpen(true);
      setSelectedIndex(0);
    },
    [searchIndex]
  );

  // Handle input change with debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      performSearch(query);
    }, 150);

    return () => clearTimeout(timer);
  }, [query, performSearch]);

  const categories = useMemo(() => {
    if (!isPageMode || allMatches.length === 0) return [];
    const counts = new Map<string, number>();
    for (const item of allMatches) {
      counts.set(item.category, (counts.get(item.category) || 0) + 1);
    }
    return [
      { name: 'Todos', count: allMatches.length },
      ...Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1])
        .map(([name, count]) => ({ name, count })),
    ];
  }, [isPageMode, allMatches]);

  // Reset category filter if current selection no longer exists in results
  useEffect(() => {
    if (
      isPageMode &&
      selectedCategory !== 'Todos' &&
      !categories.some(c => c.name === selectedCategory)
    ) {
      setSelectedCategory('Todos');
    }
  }, [isPageMode, selectedCategory, categories]);

  const displayedResults = useMemo(() => {
    if (!isPageMode) {
      return allMatches.slice(0, 8);
    }
    if (selectedCategory === 'Todos') {
      return allMatches;
    }
    return allMatches.filter(item => item.category === selectedCategory);
  }, [isPageMode, allMatches, selectedCategory]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      if (!isPageMode) {
        setIsOpen(false);
      }
      inputRef.current?.blur();
      return;
    }

    if (!isOpen || displayedResults.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % displayedResults.length);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + displayedResults.length) % displayedResults.length);
        break;
      case 'Enter':
        e.preventDefault();
        if (displayedResults[selectedIndex]) {
          window.location.href = displayedResults[selectedIndex].url;
        }
        break;
    }
  };

  // Highlight matching text
  const highlightText = (text: string, searchQuery: string) => {
    if (!searchQuery.trim()) return text;

    const normalizedText = normalizeText(text);
    const normalizedQuery = normalizeText(searchQuery.trim());
    const index = normalizedText.indexOf(normalizedQuery);

    if (index === -1) return text;

    const before = text.slice(0, index);
    const match = text.slice(index, index + normalizedQuery.length);
    const after = text.slice(index + normalizedQuery.length);

    return (
      <>
        {before}
        <mark className="search-highlight">{match}</mark>
        {after}
      </>
    );
  };

  const hasQuery = Boolean(query.trim());
  const showResults = isPageMode ? hasQuery : isOpen;

  return (
    <div
      className={`search-container ${isPageMode ? 'search-container--page' : ''}`}
      data-search-mode={mode}
      ref={searchRef}
    >
      <div className="search-input-wrapper">
        <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="11" cy="11" r="8" strokeWidth="2" />
          <path d="m21 21-4.35-4.35" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <input
          ref={inputRef}
          type="text"
          className="search-input"
          placeholder={isPageMode ? 'Buscar poderes, hechizos, lore, personajes, blog...' : 'Buscar...'}
          aria-label="Buscar en Superhéroes INC."
          value={query}
          onChange={(e) => {
            ensureIndexLoaded();
            setQuery(e.target.value);
          }}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            ensureIndexLoaded();
            if (query) setIsOpen(true);
          }}
        />
        {!query && (
          <kbd className="search-shortcut-hint" aria-hidden="true">
            Ctrl K
          </kbd>
        )}
        {query && (
          <button
            type="button"
            className="search-clear"
            onClick={() => {
              setQuery('');
              setAllMatches([]);
              setSelectedCategory('Todos');
              setIsOpen(false);
            }}
            aria-label="Limpiar búsqueda"
          >
            ×
          </button>
        )}
      </div>

      {isPageMode && hasQuery && categories.length > 1 && (
        <div className="search-page-meta">
          <p className="search-results-count">
            {allMatches.length} {allMatches.length === 1 ? 'resultado' : 'resultados'} para &ldquo;{query.trim()}&rdquo;
          </p>
          <div className="search-category-filters" role="group" aria-label="Filtrar resultados por categoría">
            {categories.map((cat) => (
              <button
                key={cat.name}
                type="button"
                className={`search-category-pill ${selectedCategory === cat.name ? 'active' : ''}`}
                onClick={() => {
                  setSelectedCategory(cat.name);
                  setSelectedIndex(0);
                }}
              >
                {cat.name} ({cat.count})
              </button>
            ))}
          </div>
        </div>
      )}

      {showResults && displayedResults.length > 0 && (
        <div className={`search-results ${isPageMode ? 'search-results--page' : ''}`}>
          {displayedResults.map((result, index) => (
            <a
              key={`${result.type}-${result.url}`}
              href={result.url}
              className={`search-result-item ${index === selectedIndex ? 'selected' : ''}`}
              onMouseEnter={() => setSelectedIndex(index)}
            >
              <div className="result-header">
                <span className="result-title">
                  {highlightText(result.title, query)}
                </span>
                <span className="result-category">{result.category}</span>
              </div>
              <p className="result-description">
                {highlightText(
                  result.description.slice(0, isPageMode ? 180 : 100),
                  query
                )}
                {result.description.length > (isPageMode ? 180 : 100) ? '...' : ''}
              </p>
            </a>
          ))}
          {!isPageMode && allMatches.length > displayedResults.length && (
            <a
              href={`/buscar/?q=${encodeURIComponent(query.trim())}`}
              className="search-view-all"
            >
              Ver todos los {allMatches.length} resultados &rarr;
            </a>
          )}
        </div>
      )}

      {showResults && hasQuery && searchIndex.length > 0 && displayedResults.length === 0 && (
        <div className={`search-results ${isPageMode ? 'search-results--page' : ''}`}>
          <div className="search-no-results">
            No se encontraron resultados para &ldquo;{query.trim()}&rdquo;
          </div>
        </div>
      )}
    </div>
  );
};

export default Search;
