import { useState, useMemo, useEffect, useRef } from 'react';
import CharacterCard from './CharacterCard';

interface Character {
    id: string;
    data: {
        name: string;
        alias?: string;
        description: string;
        image?: string;
        tags?: string[];
        groups?: string[];
        grupos?: string[];
        source?: string;
        updatedDate?: string | Date;
        rpgId?: string;
    };
}

interface GroupInfo {
    id: string;
    title: string;
}

interface CharacterListProps {
    initialCharacters: Character[];
    allGroups: GroupInfo[];
}

type CategoryTab = 'relevantes' | 'genericos' | 'todos';
type SortMode = 'name' | 'recent';
type ViewMode = 'grid' | 'compact';

const isGenericCharacter = (char: Character): boolean =>
    Boolean(char.data.tags?.includes('Genérico'));

export default function CharacterList({ initialCharacters, allGroups }: CharacterListProps) {
    const [activeTab, setActiveTab] = useState<CategoryTab>('relevantes');
    const [selectedTag, setSelectedTag] = useState<string>('Todos');
    const [selectedGroup, setSelectedGroup] = useState<string>('Todos');
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [sortBy, setSortBy] = useState<SortMode>('name');
    const [onlyWithRpg, setOnlyWithRpg] = useState<boolean>(false);
    const [viewModeOverride, setViewModeOverride] = useState<ViewMode | null>(null);
    const hydratedFromUrl = useRef(false);

    // Hydrate initial state from URL query params on mount
    useEffect(() => {
        if (typeof window === 'undefined') return;
        const params = new URLSearchParams(window.location.search);
        const tipo = params.get('tipo');
        if (tipo === 'relevantes' || tipo === 'universo') {
            setActiveTab('relevantes');
        } else if (tipo === 'genericos' || tipo === 'todos') {
            setActiveTab(tipo);
        }
        const q = params.get('q');
        if (q) setSearchTerm(q);

        const etiqueta = params.get('etiqueta');
        if (etiqueta) setSelectedTag(etiqueta);

        const grupo = params.get('grupo');
        if (grupo) setSelectedGroup(grupo);

        if (params.get('rpg') === '1') setOnlyWithRpg(true);

        const orden = params.get('orden');
        if (orden === 'name' || orden === 'recent') setSortBy(orden);

        const vista = params.get('vista');
        if (vista === 'grid' || vista === 'compact') setViewModeOverride(vista);

        hydratedFromUrl.current = true;
    }, []);

    // Sync state changes back to URL (clean query string, only non-default values)
    useEffect(() => {
        if (!hydratedFromUrl.current || typeof window === 'undefined') return;
        const params = new URLSearchParams();
        if (activeTab !== 'relevantes') params.set('tipo', activeTab);
        if (searchTerm.trim()) params.set('q', searchTerm.trim());
        if (selectedTag !== 'Todos') params.set('etiqueta', selectedTag);
        if (selectedGroup !== 'Todos') params.set('grupo', selectedGroup);
        if (onlyWithRpg) params.set('rpg', '1');
        if (sortBy !== 'name') params.set('orden', sortBy);
        if (viewModeOverride) params.set('vista', viewModeOverride);

        const query = params.toString();
        const nextUrl = query ? `${window.location.pathname}?${query}` : window.location.pathname;
        window.history.replaceState(null, '', nextUrl);
    }, [activeTab, searchTerm, selectedTag, selectedGroup, onlyWithRpg, sortBy, viewModeOverride]);

    const effectiveViewMode: ViewMode =
        viewModeOverride ?? (activeTab === 'genericos' ? 'compact' : 'grid');

    // Partition counts for top tabs
    const tabCounts = useMemo(() => {
        let genericos = 0;
        for (const char of initialCharacters) {
            if (isGenericCharacter(char)) genericos++;
        }
        return {
            relevantes: initialCharacters.length - genericos,
            genericos,
            todos: initialCharacters.length
        };
    }, [initialCharacters]);

    // Characters belonging to the active tab
    const tabCharacters = useMemo(() => {
        if (activeTab === 'genericos') {
            return initialCharacters.filter(isGenericCharacter);
        }
        if (activeTab === 'relevantes') {
            return initialCharacters.filter(char => !isGenericCharacter(char));
        }
        return initialCharacters;
    }, [initialCharacters, activeTab]);

    // Tags available in the current tab with counts
    const tagOptions = useMemo(() => {
        const counts = new Map<string, number>();
        tabCharacters.forEach(char => {
            (char.data.tags || []).forEach(tag => {
                if (activeTab === 'genericos' && tag === 'Genérico') return;
                counts.set(tag, (counts.get(tag) || 0) + 1);
            });
        });
        return Array.from(counts.entries())
            .sort((a, b) => a[0].localeCompare(b[0], 'es'))
            .map(([tag, count]) => ({ tag, count }));
    }, [tabCharacters, activeTab]);

    // Only show group selector if at least one character in the tab has groups
    const hasGroupsInTab = useMemo(
        () => tabCharacters.some(char => (char.data.groups?.length || 0) > 0),
        [tabCharacters]
    );

    const handleTabChange = (nextTab: CategoryTab) => {
        setActiveTab(nextTab);
        setSelectedTag('Todos');
        if (nextTab === 'genericos') {
            setSelectedGroup('Todos');
        }
    };

    const hasActiveFilters =
        searchTerm.trim() !== '' ||
        selectedTag !== 'Todos' ||
        selectedGroup !== 'Todos' ||
        onlyWithRpg ||
        sortBy !== 'name';

    const clearFilters = () => {
        setSearchTerm('');
        setSelectedTag('Todos');
        setSelectedGroup('Todos');
        setOnlyWithRpg(false);
        setSortBy('name');
    };

    const filteredCharacters = useMemo(() => {
        const searchLower = searchTerm.trim().toLowerCase();

        const filtered = tabCharacters.filter(char => {
            const charTags = char.data.tags || [];
            const charGroups = char.data.groups || [];

            const matchesTag = selectedTag === 'Todos' || charTags.includes(selectedTag);
            const matchesGroup = selectedGroup === 'Todos' || charGroups.includes(selectedGroup);
            const matchesRpg = !onlyWithRpg || Boolean(char.data.rpgId);

            const matchesSearch =
                !searchLower ||
                char.data.name.toLowerCase().includes(searchLower) ||
                (char.data.alias && char.data.alias.toLowerCase().includes(searchLower)) ||
                (char.data.description && char.data.description.toLowerCase().includes(searchLower)) ||
                charTags.some(t => t.toLowerCase().includes(searchLower));

            return matchesTag && matchesGroup && matchesSearch && matchesRpg;
        });

        return filtered.sort((a, b) => {
            if (sortBy === 'recent') {
                const dateA = a.data.updatedDate ? new Date(a.data.updatedDate).getTime() : 0;
                const dateB = b.data.updatedDate ? new Date(b.data.updatedDate).getTime() : 0;
                return dateB - dateA;
            }
            const nameA = a.data.alias || a.data.name;
            const nameB = b.data.alias || b.data.name;
            return nameA.localeCompare(nameB, 'es');
        });
    }, [tabCharacters, selectedTag, selectedGroup, searchTerm, sortBy, onlyWithRpg]);

    return (
        <div className="character-list-container">
            {/* 1. Pestañas principales */}
            <div className="category-tabs" role="tablist" aria-label="Tipo de personaje">
                <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'relevantes'}
                    className={`category-tab ${activeTab === 'relevantes' ? 'active' : ''}`}
                    onClick={() => handleTabChange('relevantes')}
                >
                    Relevantes <span className="tab-count">{tabCounts.relevantes}</span>
                </button>
                <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'genericos'}
                    className={`category-tab ${activeTab === 'genericos' ? 'active' : ''}`}
                    onClick={() => handleTabChange('genericos')}
                >
                    Genéricos / PNJs <span className="tab-count">{tabCounts.genericos}</span>
                </button>
                <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'todos'}
                    className={`category-tab ${activeTab === 'todos' ? 'active' : ''}`}
                    onClick={() => handleTabChange('todos')}
                >
                    Todos <span className="tab-count">{tabCounts.todos}</span>
                </button>
            </div>

            {/* 2. Barra de controles compacta */}
            <div className="controls-panel">
                <div className="controls-row">
                    <div className="search-wrapper">
                        <input
                            type="text"
                            placeholder={
                                activeTab === 'genericos'
                                    ? 'Buscar arquetipo o rol (ej: policía, hacker, médico...)'
                                    : 'Buscar personaje, alias o etiqueta...'
                            }
                            className="search-input"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            aria-label="Buscar personaje"
                        />
                        {searchTerm && (
                            <button
                                type="button"
                                className="search-clear"
                                onClick={() => setSearchTerm('')}
                                aria-label="Borrar búsqueda"
                            >
                                ×
                            </button>
                        )}
                    </div>

                    {tagOptions.length > 0 && (
                        <select
                            value={selectedTag}
                            onChange={(e) => setSelectedTag(e.target.value)}
                            className="control-select"
                            aria-label="Filtrar por etiqueta u origen"
                        >
                            <option value="Todos">Todas las etiquetas</option>
                            {tagOptions.map(({ tag, count }) => (
                                <option key={tag} value={tag}>
                                    {tag} ({count})
                                </option>
                            ))}
                        </select>
                    )}

                    {hasGroupsInTab && allGroups && allGroups.length > 0 && (
                        <select
                            value={selectedGroup}
                            onChange={(e) => setSelectedGroup(e.target.value)}
                            className="control-select"
                            aria-label="Filtrar por grupo"
                        >
                            <option value="Todos">Todos los grupos</option>
                            {allGroups.map(group => (
                                <option key={group.id} value={group.id}>
                                    {group.title}
                                </option>
                            ))}
                        </select>
                    )}

                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as SortMode)}
                        className="control-select control-select-short"
                        aria-label="Ordenar personajes"
                    >
                        <option value="name">Orden: A–Z</option>
                        <option value="recent">Orden: Recientes</option>
                    </select>

                    <label className="checkbox-container">
                        <input
                            type="checkbox"
                            checked={onlyWithRpg}
                            onChange={(e) => setOnlyWithRpg(e.target.checked)}
                            className="rpg-checkbox"
                        />
                        <span className="checkbox-text">🎲 Con ficha</span>
                    </label>
                </div>
            </div>

            {/* 3. Barra de resultados + selector de vista */}
            <div className="results-bar">
                <div className="results-meta">
                    <span className="results-count">
                        Mostrando <strong>{filteredCharacters.length}</strong> de {tabCharacters.length}{' '}
                        {activeTab === 'genericos' ? 'genéricos' : 'personajes'}
                    </span>
                    {hasActiveFilters && (
                        <button type="button" className="clear-filters-btn" onClick={clearFilters}>
                            Limpiar filtros
                        </button>
                    )}
                </div>

                <div className="view-toggle" role="group" aria-label="Modo de visualización">
                    <button
                        type="button"
                        className={`view-btn ${effectiveViewMode === 'grid' ? 'active' : ''}`}
                        onClick={() => setViewModeOverride('grid')}
                        title="Vista en tarjetas"
                    >
                        ▦ Tarjetas
                    </button>
                    <button
                        type="button"
                        className={`view-btn ${effectiveViewMode === 'compact' ? 'active' : ''}`}
                        onClick={() => setViewModeOverride('compact')}
                        title="Vista compacta"
                    >
                        ☰ Compacta
                    </button>
                </div>
            </div>

            {/* 4. Galería */}
            <div className={effectiveViewMode === 'compact' ? 'characters-compact-grid' : 'characters-grid'}>
                {filteredCharacters.map((char) => (
                    <CharacterCard
                        key={char.id}
                        slug={char.id}
                        data={char.data}
                        compact={effectiveViewMode === 'compact'}
                    />
                ))}

                {filteredCharacters.length === 0 && (
                    <div className="no-results">
                        <p>No se encontraron personajes que coincidan con los filtros.</p>
                        {hasActiveFilters && (
                            <button type="button" className="clear-filters-btn" onClick={clearFilters}>
                                Restablecer filtros
                            </button>
                        )}
                    </div>
                )}
            </div>

            <style>{`
                .character-list-container {
                    font-family: var(--font-body, system-ui, sans-serif);
                    max-width: 1400px;
                    margin: 0 auto;
                }

                .category-tabs {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 0.6rem;
                    margin-bottom: 1rem;
                }

                .category-tab {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.5rem;
                    padding: 0.65rem 1.25rem;
                    border: 2px solid var(--color-secondary, #000);
                    background: #fff;
                    color: var(--color-secondary, #000);
                    font-family: var(--font-comic, "Bangers", system-ui, sans-serif);
                    font-size: 1.1rem;
                    letter-spacing: 0.5px;
                    cursor: pointer;
                    border-radius: 8px;
                    box-shadow: 3px 3px 0px var(--color-secondary, #000);
                    transition: transform 0.15s ease, background-color 0.15s ease, color 0.15s ease;
                }

                .category-tab:hover {
                    transform: translateY(-1px);
                    background: #f7f7f7;
                }

                .category-tab.active {
                    background: var(--color-secondary, #000);
                    color: #fff;
                    box-shadow: 3px 3px 0px var(--color-primary, #e63946);
                }

                .tab-count {
                    font-family: var(--font-body, system-ui, sans-serif);
                    font-size: 0.78rem;
                    font-weight: 700;
                    padding: 0.1rem 0.5rem;
                    border-radius: 12px;
                    background: rgba(0, 0, 0, 0.08);
                    color: inherit;
                }

                .category-tab.active .tab-count {
                    background: rgba(255, 255, 255, 0.2);
                }

                .controls-panel {
                    background: #fff;
                    padding: 1rem 1.25rem;
                    border: 2px solid var(--color-secondary, #000);
                    border-radius: 8px;
                    box-shadow: 4px 4px 0px rgba(0, 0, 0, 0.1);
                    margin-bottom: 1rem;
                }

                .controls-row {
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    gap: 0.75rem;
                }

                .search-wrapper {
                    position: relative;
                    flex: 1 1 260px;
                    min-width: 220px;
                }

                .search-input {
                    width: 100%;
                    padding: 0.65rem 2.2rem 0.65rem 1rem;
                    border: 2px solid var(--color-secondary, #000);
                    border-radius: 8px;
                    font-family: var(--font-body, system-ui, sans-serif);
                    font-size: 0.95rem;
                    outline: none;
                    box-sizing: border-box;
                }

                .search-input:focus {
                    border-color: var(--color-primary, #e63946);
                }

                .search-clear {
                    position: absolute;
                    right: 0.5rem;
                    top: 50%;
                    transform: translateY(-50%);
                    border: none;
                    background: transparent;
                    font-size: 1.3rem;
                    line-height: 1;
                    cursor: pointer;
                    color: #666;
                    padding: 0.2rem 0.4rem;
                }

                .search-clear:hover {
                    color: #000;
                }

                .control-select {
                    padding: 0.62rem 0.9rem;
                    border: 2px solid var(--color-secondary, #000);
                    background: #fff;
                    font-family: var(--font-body, system-ui, sans-serif);
                    font-weight: 700;
                    border-radius: 8px;
                    font-size: 0.88rem;
                    cursor: pointer;
                    outline: none;
                    max-width: 230px;
                }

                .control-select-short {
                    max-width: 175px;
                }

                .control-select:hover {
                    background: #f5f5f5;
                }

                .checkbox-container {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.45rem;
                    cursor: pointer;
                    user-select: none;
                    padding: 0.55rem 0.85rem;
                    border: 2px solid var(--color-secondary, #000);
                    border-radius: 8px;
                    background: #fff;
                    transition: background-color 0.15s ease;
                }

                .checkbox-container:hover {
                    background: #f5f5f5;
                }

                .rpg-checkbox {
                    appearance: none;
                    -webkit-appearance: none;
                    width: 17px;
                    height: 17px;
                    border: 2px solid var(--color-secondary, #000);
                    background: white;
                    border-radius: 4px;
                    cursor: pointer;
                    position: relative;
                    margin: 0;
                    flex-shrink: 0;
                }

                .rpg-checkbox:checked {
                    background: var(--color-accent, #2c5f8d);
                }

                .rpg-checkbox:checked::after {
                    content: "✓";
                    position: absolute;
                    color: white;
                    font-size: 0.72rem;
                    font-weight: bold;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                }

                .checkbox-text {
                    font-size: 0.85rem;
                    font-weight: 800;
                    text-transform: uppercase;
                    font-family: var(--font-heading, monospace);
                    color: var(--color-text, #000);
                    white-space: nowrap;
                }

                .results-bar {
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: space-between;
                    align-items: center;
                    gap: 0.75rem;
                    margin-bottom: 1.25rem;
                    padding: 0 0.15rem;
                }

                .results-meta {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 0.75rem;
                }

                .results-count {
                    font-size: 0.92rem;
                    color: #444;
                }

                .clear-filters-btn {
                    padding: 0.3rem 0.75rem;
                    border: 2px solid var(--color-secondary, #000);
                    background: #fff;
                    color: var(--color-primary, #c1121f);
                    font-weight: 700;
                    font-size: 0.8rem;
                    border-radius: 6px;
                    cursor: pointer;
                    transition: all 0.15s ease;
                }

                .clear-filters-btn:hover {
                    background: var(--color-primary, #c1121f);
                    color: #fff;
                }

                .view-toggle {
                    display: inline-flex;
                    border: 2px solid var(--color-secondary, #000);
                    border-radius: 8px;
                    overflow: hidden;
                    background: #fff;
                }

                .view-btn {
                    padding: 0.4rem 0.8rem;
                    border: none;
                    background: transparent;
                    font-weight: 700;
                    font-size: 0.82rem;
                    cursor: pointer;
                    color: #333;
                    transition: background-color 0.15s ease, color 0.15s ease;
                }

                .view-btn + .view-btn {
                    border-left: 2px solid var(--color-secondary, #000);
                }

                .view-btn.active {
                    background: var(--color-secondary, #000);
                    color: #fff;
                }

                .characters-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
                    gap: var(--spacing-xl, 2rem);
                }

                .characters-compact-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
                    gap: 1rem;
                }

                .no-results {
                    grid-column: 1 / -1;
                    text-align: center;
                    padding: 2.5rem 1rem;
                    font-size: 1.1rem;
                    color: #555;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 1rem;
                }

                @media (max-width: 768px) {
                    .controls-panel {
                        padding: 0.85rem;
                    }

                    .controls-row {
                        flex-direction: column;
                        align-items: stretch;
                    }

                    .search-wrapper,
                    .control-select,
                    .control-select-short,
                    .checkbox-container {
                        width: 100%;
                        max-width: 100%;
                    }

                    .characters-grid,
                    .characters-compact-grid {
                        grid-template-columns: 1fr;
                        gap: 1rem;
                    }
                }
            `}</style>
        </div>
    );
}
