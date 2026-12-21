import { useState, useMemo } from 'react';
import { type TmtCharacterEntry, type TmtGroup } from '../hooks/useTmtStore';
import { charName, getStatValue } from '../utils/tmtUtils';
import {
    COMPARATIVA_PRESETS,
    parseComparableNumber,
    selectComparativaColumns,
    type ComparativaColumn,
    type ComparativaPresetId,
    type ComparativaSection,
} from '../utils/comparativaUtils';
import { computeCharacterSheetData } from '../../character/hooks/useCharacterSheetData';
import CharacterSheet from '../../character/CharacterSheet';
import GroupFilterBar from './GroupFilterBar';
import TerminalAvatar from './TerminalAvatar';
import './ComparativaScreen.css';

interface ComparativaScreenProps {
    characters: TmtCharacterEntry[];
    groups: TmtGroup[];
}

const SECTION_CLASS: Record<ComparativaSection, { header: string; cell: string }> = {
    attributes: { header: 'attr-header', cell: 'attr-cell' },
    combat: { header: 'combat-header', cell: 'combat-cell' },
    other: { header: 'other-header', cell: 'other-cell' },
    skills: { header: 'skill-header', cell: 'skill-cell' },
    powers: { header: 'power-header', cell: 'power-cell' },
    spells: { header: 'spell-header', cell: 'spell-cell' },
    tech: { header: 'tech-header', cell: 'tech-cell' },
};

const ATTRIBUTE_ORDER = [
    'Fuerza',
    'Constitución',
    'Agilidad',
    'Inteligencia',
    'Percepción',
    'Apariencia',
    'Voluntad',
];

export default function ComparativaScreen({ characters, groups }: ComparativaScreenProps) {
    const [selectedRole, setSelectedRole] = useState<'all' | 'pj' | 'pnj'>('all');
    const [selectedGroupIds, setSelectedGroupIds] = useState<string[]>([]);
    const [preset, setPreset] = useState<ComparativaPresetId>('combate');
    const [columnQuery, setColumnQuery] = useState('');
    const [visibleSections, setVisibleSections] = useState<ComparativaSection[]>([
        'attributes',
        'combat',
        'other',
        'skills',
        'powers',
        'spells',
        'tech',
    ]);
    const [sortState, setSortState] = useState<{ columnId: string; dir: 'desc' | 'asc' } | null>(null);

    // Filter characters by role and groups
    const filteredCharacters = useMemo(() => {
        return characters.filter((c) => {
            const roleMatch = selectedRole === 'all' || c.role === selectedRole;
            const groupMatch = selectedGroupIds.length === 0 || selectedGroupIds.some((id) => c.groupIds.includes(id));
            return roleMatch && groupMatch;
        });
    }, [characters, selectedRole, selectedGroupIds]);

    // Centralized projection via CharacterSheet engine (respecting activeFormId)
    const sheetDataById = useMemo(() => {
        const map = new Map<string, ReturnType<typeof computeCharacterSheetData>>();
        characters.forEach((c) => {
            map.set(c.id, computeCharacterSheetData(c.characterData, c.activeFormId || 'base'));
        });
        return map;
    }, [characters]);

    // Build unified column catalog across all loaded characters
    const { allColumns, hasSpells, hasTech } = useMemo(() => {
        const attrSet = new Set<string>();
        const combatSet = new Set<string>();
        const otherSet = new Set<string>();
        const skillSet = new Set<string>();
        const powerSet = new Set<string>();
        const spellSet = new Set<string>();
        const techSet = new Set<string>();

        characters.forEach((c) => {
            const sd = sheetDataById.get(c.id);
            const attrVals = sd?.activeCharacter?.attributes?.values || {};
            Object.keys(attrVals).forEach((k) => attrSet.add(k));
            (sd?.combatStats || []).forEach((s) => s.label && combatSet.add(s.label));
            (sd?.otherStats || []).forEach((s) => s.label && otherSet.add(s.label));
            (sd?.generalSkillItems || []).forEach((s: any) => s?.name && skillSet.add(s.name));
            (sd?.specialSkillItems || []).forEach((s: any) => s?.name && skillSet.add(s.name));
            (sd?.powersData || []).forEach((p) => p.name && powerSet.add(p.name));
            (sd?.spellsData || []).forEach((s) => s.name && spellSet.add(s.name));
            (sd?.techData || []).forEach((m) => m.name && techSet.add(m.name));
        });

        const sortedAttrs = Array.from(attrSet).sort((a, b) => {
            const ia = ATTRIBUTE_ORDER.indexOf(a);
            const ib = ATTRIBUTE_ORDER.indexOf(b);
            if (ia !== -1 && ib !== -1) return ia - ib;
            if (ia !== -1) return -1;
            if (ib !== -1) return 1;
            return a.localeCompare(b, 'es');
        });

        const cols: ComparativaColumn[] = [
            ...sortedAttrs.map((label) => ({
                id: `attributes:${label}`,
                section: 'attributes' as const,
                label,
                shortLabel: label.slice(0, 3).toUpperCase(),
            })),
            ...Array.from(combatSet).map((label) => ({
                id: `combat:${label}`,
                section: 'combat' as const,
                label,
            })),
            ...Array.from(otherSet).map((label) => ({
                id: `other:${label}`,
                section: 'other' as const,
                label,
            })),
            ...Array.from(skillSet)
                .sort((a, b) => a.localeCompare(b, 'es'))
                .map((label) => ({
                    id: `skills:${label}`,
                    section: 'skills' as const,
                    label,
                })),
            ...Array.from(powerSet)
                .sort((a, b) => a.localeCompare(b, 'es'))
                .map((label) => ({
                    id: `powers:${label}`,
                    section: 'powers' as const,
                    label,
                })),
            ...Array.from(spellSet)
                .sort((a, b) => a.localeCompare(b, 'es'))
                .map((label) => ({
                    id: `spells:${label}`,
                    section: 'spells' as const,
                    label,
                })),
            ...Array.from(techSet)
                .sort((a, b) => a.localeCompare(b, 'es'))
                .map((label) => ({
                    id: `tech:${label}`,
                    section: 'tech' as const,
                    label,
                })),
        ];

        return {
            allColumns: cols,
            hasSpells: spellSet.size > 0,
            hasTech: techSet.size > 0,
        };
    }, [characters, sheetDataById]);

    const displayedColumns = useMemo(
        () => selectComparativaColumns(allColumns, preset, visibleSections, columnQuery),
        [allColumns, preset, visibleSections, columnQuery]
    );

    const getCellValue = (c: TmtCharacterEntry, col: ComparativaColumn): string => {
        const sd = sheetDataById.get(c.id);
        const data = sd?.activeCharacter || c.characterData;

        switch (col.section) {
            case 'attributes': {
                const val = data?.attributes?.values?.[col.label];
                return val !== undefined && val !== null && val !== '' ? String(val) : '-';
            }
            case 'combat':
                return getStatValue(sd?.combatStats || [], col.label);
            case 'other':
                return getStatValue(sd?.otherStats || [], col.label);
            case 'skills': {
                const allCharSkills = [...(sd?.generalSkillItems || []), ...(sd?.specialSkillItems || [])];
                const skill = allCharSkills.find((sk: any) => sk.name === col.label);
                return skill ? String(skill.value) : '-';
            }
            case 'powers': {
                const power = (sd?.powersData || []).find((pw) => pw.name === col.label);
                return power ? (power.rank || power.val || '✓') : '-';
            }
            case 'spells': {
                const spell = (sd?.spellsData || []).find((sp) => sp.name === col.label);
                return spell ? (spell.rank || '✓') : '-';
            }
            case 'tech': {
                const mod = (sd?.techData || []).find((tm) => tm.name === col.label);
                return mod ? (mod.location || '✓') : '-';
            }
        }
    };

    // Sort characters by active column
    const sortedCharacters = useMemo(() => {
        if (!sortState) return filteredCharacters;

        const copy = [...filteredCharacters];
        if (sortState.columnId === '__name__') {
            copy.sort((a, b) => {
                const cmp = charName(a).localeCompare(charName(b), 'es');
                return sortState.dir === 'asc' ? cmp : -cmp;
            });
            return copy;
        }

        const col = allColumns.find((c) => c.id === sortState.columnId);
        if (!col) return copy;

        copy.sort((a, b) => {
            const rawA = getCellValue(a, col);
            const rawB = getCellValue(b, col);
            const numA = parseComparableNumber(rawA);
            const numB = parseComparableNumber(rawB);

            if (numA !== null && numB !== null) {
                return sortState.dir === 'desc' ? numB - numA : numA - numB;
            }
            if (numA !== null) return -1;
            if (numB !== null) return 1;

            // Non-numeric fallback (keep '-' at bottom)
            if (rawA === '-' && rawB !== '-') return 1;
            if (rawB === '-' && rawA !== '-') return -1;
            const cmp = rawA.localeCompare(rawB, 'es');
            return sortState.dir === 'asc' ? cmp : -cmp;
        });

        return copy;
    }, [filteredCharacters, sortState, allColumns, sheetDataById]);

    // Compute maximum numeric value per displayed column for quick visual scan
    const maxByColumnId = useMemo(() => {
        const map = new Map<string, number>();
        if (sortedCharacters.length < 2) return map;

        displayedColumns.forEach((col) => {
            let maxVal: number | null = null;
            let countNumeric = 0;
            sortedCharacters.forEach((c) => {
                const num = parseComparableNumber(getCellValue(c, col));
                if (num !== null) {
                    countNumeric++;
                    if (maxVal === null || num > maxVal) {
                        maxVal = num;
                    }
                }
            });
            if (maxVal !== null && countNumeric >= 2) {
                map.set(col.id, maxVal);
            }
        });
        return map;
    }, [sortedCharacters, displayedColumns, sheetDataById]);

    const handleSortColumn = (columnId: string) => {
        setSortState((prev) => {
            if (!prev || prev.columnId !== columnId) {
                return { columnId, dir: columnId === '__name__' ? 'asc' : 'desc' };
            }
            if (prev.dir === 'desc') return { columnId, dir: 'asc' };
            return null;
        });
    };

    const toggleGroup = (id: string) => {
        setSelectedGroupIds((curr) =>
            curr.includes(id) ? curr.filter((i) => i !== id) : [...curr, id]
        );
    };

    const toggleSection = (section: ComparativaSection) => {
        setVisibleSections((curr) =>
            curr.includes(section) ? curr.filter((s) => s !== section) : [...curr, section]
        );
    };

    const renderSortIndicator = (columnId: string) => {
        if (sortState?.columnId !== columnId) return <span className="sort-indicator muted">⇅</span>;
        return <span className="sort-indicator active">{sortState.dir === 'desc' ? '↓' : '↑'}</span>;
    };

    return (
        <div className="tmt-screen comparativa-screen">
            <div className="tmt-screen-banner">
                <span className="tmt-screen-banner-icon">📊</span>
                <div className="tmt-screen-banner-text">
                    <h2>Comparativa de Personajes</h2>
                    <p>
                        Comparando <strong>{sortedCharacters.length}</strong> personajes ·{' '}
                        <strong>{displayedColumns.length}</strong> columnas visibles
                    </p>
                </div>
            </div>

            <GroupFilterBar
                groups={groups}
                selectedGroupIds={selectedGroupIds}
                onToggleGroup={toggleGroup}
                onClearFilters={() => setSelectedGroupIds([])}
            />

            <div className="comparativa-controls">
                <div className="comparativa-top-row">
                    <div className="comparativa-presets" role="group" aria-label="Vistas rápidas">
                        {COMPARATIVA_PRESETS.map((p) => (
                            <button
                                key={p.id}
                                type="button"
                                className={`comparativa-preset-btn${preset === p.id && !columnQuery.trim() ? ' active' : ''}`}
                                title={p.description}
                                onClick={() => {
                                    setPreset(p.id);
                                    setColumnQuery('');
                                }}
                            >
                                <span>{p.icon}</span>
                                <span>{p.label}</span>
                            </button>
                        ))}
                    </div>

                    <div className="comparativa-right-controls">
                        <div className="comparativa-col-search-wrap">
                            <input
                                type="search"
                                className="comparativa-col-search"
                                placeholder="🔎 Buscar columna (ej. Percepción, Parada, Mecánica...)"
                                value={columnQuery}
                                onChange={(e) => setColumnQuery(e.target.value)}
                            />
                        </div>

                        <div className="filter-group">
                            <label>ROL:</label>
                            <select value={selectedRole} onChange={(e) => setSelectedRole(e.target.value as 'all' | 'pj' | 'pnj')}>
                                <option value="all">Todos</option>
                                <option value="pj">PJs</option>
                                <option value="pnj">PNJs</option>
                            </select>
                        </div>
                    </div>
                </div>

                {columnQuery.trim() && (
                    <div className="comparativa-search-banner">
                        <span>
                            Buscando <strong>"{columnQuery.trim()}"</strong> en todas las secciones ({displayedColumns.length} coincidencias).
                        </span>
                        <button type="button" className="tmt-header-btn" onClick={() => setColumnQuery('')}>
                            ✕ Limpiar búsqueda
                        </button>
                    </div>
                )}

                {preset === 'todo' && !columnQuery.trim() && (
                    <div className="section-toggles">
                        <label>SECCIONES:</label>
                        <button type="button" className={visibleSections.includes('attributes') ? 'active' : ''} onClick={() => toggleSection('attributes')}>Características</button>
                        <button type="button" className={visibleSections.includes('combat') ? 'active' : ''} onClick={() => toggleSection('combat')}>Combate</button>
                        <button type="button" className={visibleSections.includes('other') ? 'active' : ''} onClick={() => toggleSection('other')}>Otros</button>
                        <button type="button" className={visibleSections.includes('skills') ? 'active' : ''} onClick={() => toggleSection('skills')}>Habilidades</button>
                        <button type="button" className={visibleSections.includes('powers') ? 'active' : ''} onClick={() => toggleSection('powers')}>Poderes</button>
                        {hasSpells && (
                            <button type="button" className={visibleSections.includes('spells') ? 'active' : ''} onClick={() => toggleSection('spells')}>Hechizos</button>
                        )}
                        {hasTech && (
                            <button type="button" className={visibleSections.includes('tech') ? 'active' : ''} onClick={() => toggleSection('tech')}>Módulos</button>
                        )}
                    </div>
                )}
            </div>

            <div className="comparativa-table-container">
                <table className="comparativa-table">
                    <thead>
                        <tr>
                            <th
                                className="sticky-col sortable-th"
                                onClick={() => handleSortColumn('__name__')}
                                title="Ordenar por nombre"
                            >
                                Personaje {renderSortIndicator('__name__')}
                            </th>
                            {displayedColumns.map((col) => (
                                <th
                                    key={col.id}
                                    className={`${SECTION_CLASS[col.section].header} sortable-th`}
                                    title={`${col.label} — clic para ordenar`}
                                    onClick={() => handleSortColumn(col.id)}
                                >
                                    {col.shortLabel || col.label} {renderSortIndicator(col.id)}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {sortedCharacters.map((c) => {
                            const sd = sheetDataById.get(c.id);
                            const data = sd?.activeCharacter || c.characterData;
                            const effectiveFormId = sd?.effectiveFormId || 'base';
                            const activeForm = effectiveFormId !== 'base'
                                ? sd?.availableForms.find((f) => f.id === effectiveFormId)
                                : null;
                            const displayName = charName(c);

                            return (
                                <tr key={c.id}>
                                    <td className="sticky-col char-name-cell">
                                        <CharacterSheet
                                            character={c.characterData}
                                            initialFormId={effectiveFormId}
                                            renderTrigger={(open) => (
                                                <button
                                                    type="button"
                                                    className="char-name-wrapper char-name-trigger"
                                                    onClick={open}
                                                    title="Abrir ficha detallada"
                                                >
                                                    <span className={`role-indicator ${c.role}`}>{c.role === 'pj' ? 'P' : 'N'}</span>
                                                    <TerminalAvatar
                                                        icon={data?.icon}
                                                        name={displayName}
                                                        className="char-avatar-mini"
                                                    />
                                                    <span className="char-name-text">
                                                        {displayName}
                                                        {activeForm && (
                                                            <span className="comparativa-form-badge" title={`Forma activa: ${activeForm.name}`}>
                                                                🔄 {activeForm.name}
                                                            </span>
                                                        )}
                                                    </span>
                                                </button>
                                            )}
                                        />
                                    </td>
                                    {displayedColumns.map((col) => {
                                        const val = getCellValue(c, col);
                                        const colMax = maxByColumnId.get(col.id);
                                        const num = colMax !== undefined ? parseComparableNumber(val) : null;
                                        const isMax = colMax !== undefined && num !== null && num === colMax;

                                        return (
                                            <td
                                                key={col.id}
                                                className={`value-cell ${SECTION_CLASS[col.section].cell}${isMax ? ' is-col-max' : ''}`}
                                            >
                                                {val}
                                            </td>
                                        );
                                    })}
                                </tr>
                            );
                        })}
                        {sortedCharacters.length === 0 && (
                            <tr>
                                <td colSpan={Math.max(2, displayedColumns.length + 1)} className="empty-table-msg">
                                    {characters.length === 0
                                        ? 'No hay personajes cargados todavía.'
                                        : 'No hay personajes que coincidan con los filtros.'}
                                </td>
                            </tr>
                        )}
                        {sortedCharacters.length > 0 && displayedColumns.length === 0 && (
                            <tr>
                                <td colSpan={2} className="empty-table-msg">
                                    No se encontraron columnas para esta selección.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
