import { useCharacterSheetData } from '../../character/hooks/useCharacterSheetData';
import { getStatDisplayValue } from '../../../utils/characterCalculations';

function parseStatNumber(value: unknown): number {
    const display = getStatDisplayValue(value);
    const parsed = parseInt(display, 10);
    return isNaN(parsed) ? 0 : parsed;
}

function findStatInSource(source: any, matchers: string[]): number {
    if (!source) return 0;

    if (Array.isArray(source)) {
        const line = source.find(
            (s: any) =>
                typeof s === 'string' &&
                matchers.some((m) => s.toLowerCase().includes(m.toLowerCase()))
        );
        return line ? parseInt(line.split(':')[1]?.trim() || '0', 10) || 0 : 0;
    }

    if (typeof source === 'object') {
        const key = Object.keys(source).find((k) =>
            matchers.some((m) => k.toLowerCase().includes(m.toLowerCase()))
        );
        return key ? parseStatNumber(source[key]) : 0;
    }

    return 0;
}

/**
 * Extracts maxHealth, maxMental and maxWillpower from character data
 * using the centralized CharacterSheet engine (supporting origins, modPerLevel,
 * StatBreakdown overrides and legacy formats).
 */
export function extractVitals(characterData: any, activeFormId: string = 'base') {
    const sheetData = useCharacterSheetData(characterData || {}, activeFormId);
    const activeChar = sheetData.activeCharacter || characterData || {};

    const pvEntry = sheetData.combatStats.find((s) => s.label === 'Puntos de Vida');
    const eqmEntry = sheetData.combatStats.find((s) => s.label === 'Equilibrio Mental');

    let maxH = pvEntry ? parseStatNumber(pvEntry.value) : 0;
    let maxM = eqmEntry ? parseStatNumber(eqmEntry.value) : 0;

    // Fallback for legacy shorthand keys ('PV', 'EQM') not handled by applyStatsOverrides
    if (maxH === 0) {
        maxH = findStatInSource(activeChar?.combatstats, ['Puntos de Vida', 'PV']);
    }
    if (maxM === 0) {
        maxM = findStatInSource(activeChar?.combatstats, ['Equilibrio Mental', 'EQM']);
    }

    // Willpower (Voluntad): attribute first, then legacy combatstats/otherstats fallback
    let maxV =
        Number(activeChar?.attributes?.values?.Voluntad ?? activeChar?.attributes?.Voluntad) || 0;

    if (maxV === 0) {
        maxV =
            findStatInSource(activeChar?.combatstats, ['voluntad']) ||
            findStatInSource(activeChar?.otherstats, ['voluntad']) ||
            0;
    }

    return { maxH, maxM, maxV };
}

/**
 * Calculates current health/mental/willpower after a change, clamped to [0, max].
 */
export function calculateStatChange(current: number, max: number, change: number): number {
    return Math.max(0, Math.min(max, current + change));
}
