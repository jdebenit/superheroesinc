import { computeCharacterSheetData } from '../../character/hooks/useCharacterSheetData';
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
    const sheetData = computeCharacterSheetData(characterData || {}, activeFormId);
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

export type AbsorptionMode = 'full' | 'half' | 'third' | 'ignore';

export interface DamageCalculationResult {
    rawDamage: number;
    baseAbsorption: number;
    effectiveAbsorption: number;
    netDamage: number;
    delta: number;
    autoNote: string;
}

/**
 * Calculates net damage after applying physical/mental damage absorption (DAF/DAM),
 * supporting full (x1), half (/2), one-third (/3 for slashing weapons) and ignored (0) absorption.
 */
export function calculateAbsorbedDamage(
    rawDamage: number,
    baseAbsorption: number,
    mode: AbsorptionMode,
    absorptionLabel: string = 'DA'
): DamageCalculationResult {
    const cleanRaw = Math.max(0, Math.floor(Number(rawDamage) || 0));
    const cleanBase = Math.max(0, Math.floor(Number(baseAbsorption) || 0));

    let effectiveAbsorption = cleanBase;
    let modeSuffix = '';

    if (mode === 'half') {
        effectiveAbsorption = Math.floor(cleanBase / 2);
        modeSuffix = ' (1/2)';
    } else if (mode === 'third') {
        effectiveAbsorption = Math.floor(cleanBase / 3);
        modeSuffix = ' (1/3 cortante)';
    } else if (mode === 'ignore') {
        effectiveAbsorption = 0;
    }

    const netDamage = Math.max(0, cleanRaw - effectiveAbsorption);
    const delta = netDamage > 0 ? -netDamage : 0;

    let autoNote = '';
    if (cleanRaw > 0) {
        if (mode === 'ignore') {
            autoNote = `Daño ${cleanRaw} (ignora ${absorptionLabel}) = -${netDamage}`;
        } else {
            autoNote = `Daño ${cleanRaw} − ${absorptionLabel} ${effectiveAbsorption}${modeSuffix} = ${netDamage > 0 ? `-${netDamage}` : '0 (absorbido)'}`;
        }
    }

    return {
        rawDamage: cleanRaw,
        baseAbsorption: cleanBase,
        effectiveAbsorption,
        netDamage,
        delta,
        autoNote,
    };
}

/**
 * Resolves the character's physical (DAF) or mental (DAM) damage absorption
 * using the centralized CharacterSheet engine.
 */
export function getCharacterAbsorption(
    characterData: any,
    statType: 'health' | 'mental' | 'willpower',
    activeFormId: string = 'base'
): { value: number; label: string } | null {
    if (statType === 'willpower') return null;

    const sheetData = computeCharacterSheetData(characterData || {}, activeFormId);
    const targetLabel = statType === 'health' ? 'Daño absorbido físico' : 'Daño absorbido mental';
    const shortLabel = statType === 'health' ? 'DAF' : 'DAM';

    const normalize = (str: string) =>
        str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

    const match = sheetData.otherStats.find(
        (s) => normalize(s.label) === normalize(targetLabel)
    );
    const parsed = match ? parseStatNumber(match.value) : 0;
    return { value: Math.max(0, parsed), label: shortLabel };
}
