export type ComparativaSection =
    | 'attributes'
    | 'combat'
    | 'other'
    | 'skills'
    | 'powers'
    | 'spells'
    | 'tech';

export type ComparativaPresetId = 'combate' | 'pasivas' | 'caracteristicas' | 'poderes' | 'todo';

export interface ComparativaColumn {
    id: string;
    section: ComparativaSection;
    label: string;
    shortLabel?: string;
}

export const normalizeComparativaKey = (str: string): string =>
    (str || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^\w\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

export const COMBATE_PRESET_KEYS = new Set(
    [
        'Puntos de Vida',
        'Equilibrio Mental',
        'Iniciativa y Reflejos',
        'Acciones por asalto',
        'Parada Fisica',
        'Parada mental',
        'Daño absorbido físico',
        'Daño absorbido mental',
        'Modificador de impacto',
        'Modificador Psionico',
    ].map(normalizeComparativaKey)
);

export const PASIVAS_PRESET_KEYS = new Set(
    [
        'Percepción',
        'Inteligencia',
        'Voluntad',
        'Resistencia a prejuicios',
        'Inconsciencia',
        'Alerta',
        'Acechar/Discreción',
        'Empatía',
        'Buscar',
        'Rastrear',
        'Ocultar',
        'Elocuencia',
        'Liderazgo',
        'Interrogatorio',
        'Conocimientos generales',
        'Primeros auxilios',
    ].map(normalizeComparativaKey)
);

export const COMPARATIVA_PRESETS: Array<{ id: ComparativaPresetId; label: string; icon: string; description: string }> = [
    { id: 'combate', label: 'Combate', icon: '⚔️', description: 'PV, EQM, Iniciativa, Acciones y Defensas' },
    { id: 'pasivas', label: 'Pasivas / Exploración', icon: '👁️', description: 'PER, INT, VOL y habilidades de percepción/sociales' },
    { id: 'caracteristicas', label: 'Características', icon: '💪', description: 'Las 7 características base' },
    { id: 'poderes', label: 'Poderes y Magia', icon: '⚡', description: 'Poderes, hechizos y módulos tecnológicos' },
    { id: 'todo', label: 'Personalizado', icon: '📋', description: 'Elige libremente las secciones a mostrar' },
];

/**
 * Extracts a numeric value for sorting and max-highlighting from strings like:
 * "135%", "140", "+20", "Elevado (41)", "R3", "3,0m / 9,1m".
 * Returns null if no numeric value can be parsed (e.g. "-" or "✓").
 */
export function parseComparableNumber(raw: unknown): number | null {
    if (raw === null || raw === undefined) return null;
    if (typeof raw === 'number') return Number.isFinite(raw) ? raw : null;

    const str = String(raw).trim();
    if (!str || str === '-') return null;

    // Prioritize number inside parentheses like "Elevado (41)"
    const parenMatch = str.match(/\((-?\d+(?:[.,]\d+)?)\)/);
    if (parenMatch) {
        const val = parseFloat(parenMatch[1].replace(',', '.'));
        return isNaN(val) ? null : val;
    }

    // Standard leading or embedded number (e.g. "135%", "+20", "R4", "140")
    const numMatch = str.match(/-?\d+(?:[.,]\d+)?/);
    if (!numMatch) return null;

    const val = parseFloat(numMatch[0].replace(',', '.'));
    return isNaN(val) ? null : val;
}

/**
 * Filters available columns according to the active search query (searches across ALL columns),
 * or the active preset / manual section toggles when query is empty.
 */
export function selectComparativaColumns(
    allColumns: ComparativaColumn[],
    preset: ComparativaPresetId,
    visibleSections: ComparativaSection[],
    columnQuery: string
): ComparativaColumn[] {
    const normQuery = normalizeComparativaKey(columnQuery);

    if (normQuery) {
        return allColumns.filter((col) => {
            const normLabel = normalizeComparativaKey(col.label);
            const normShort = col.shortLabel ? normalizeComparativaKey(col.shortLabel) : '';
            return normLabel.includes(normQuery) || (normShort && normShort.includes(normQuery));
        });
    }

    switch (preset) {
        case 'combate':
            return allColumns.filter(
                (col) =>
                    (col.section === 'combat' || col.section === 'other') &&
                    COMBATE_PRESET_KEYS.has(normalizeComparativaKey(col.label))
            );
        case 'pasivas':
            return allColumns.filter(
                (col) =>
                    (col.section === 'attributes' || col.section === 'other' || col.section === 'skills') &&
                    PASIVAS_PRESET_KEYS.has(normalizeComparativaKey(col.label))
            );
        case 'caracteristicas':
            return allColumns.filter((col) => col.section === 'attributes');
        case 'poderes':
            return allColumns.filter(
                (col) => col.section === 'powers' || col.section === 'spells' || col.section === 'tech'
            );
        case 'todo':
        default:
            return allColumns.filter((col) => visibleSections.includes(col.section));
    }
}
