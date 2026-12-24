import { type TmtCharacterEntry } from '../hooks/tmtTypes';
import { getInitials, getCharacterDisplayName, getCharacterSubtitle } from '../../../utils/characterDisplay';
import { getStatDisplayValue } from '../../../utils/characterCalculations';
import { computeCharacterSheetData } from '../../character/hooks/useCharacterSheetData';

export const INITIATIVE_MODS = [
    { label: 'Ninguno', value: 0 },
    { label: 'Sorprendido', value: -50 },
    { label: 'Aturdido', value: -30 },
    { label: 'Caído', value: -15 },
    { label: 'Concentrado', value: -20 },
];

/**
 * Get the first two characters of a name as initials.
 */
export function initials(name: string): string {
    return getInitials(name);
}

/**
 * Get the best display name for a character (alias > name > fallback).
 */
export function charName(entry: TmtCharacterEntry): string {
    return getCharacterDisplayName(entry.characterData);
}

/**
 * Get a formatted subtitle for a character (Name · Level).
 */
export function charSubtitle(entry: TmtCharacterEntry): string {
    return getCharacterSubtitle(entry.characterData);
}

/**
 * Get the current initiative value (stored initiative or base calculation).
 */
export function getIniciativa(entry: TmtCharacterEntry): number {
    const base = typeof entry.initiative === 'number' ? entry.initiative : getBaseIniciativa(entry);
    return base + (entry.initiativeMod || 0);
}

/**
 * Calculate the base initiative using the centralized CharacterSheet engine
 * (respecting the character's currently active transformation/form).
 */
export function getBaseIniciativa(entry: TmtCharacterEntry): number {
    const sheetData = computeCharacterSheetData(entry.characterData || {}, entry.activeFormId || 'base');
    const initEntry = sheetData.combatStats.find((s) => s.label === 'Iniciativa y Reflejos');
    if (initEntry) {
        const parsed = parseInt(initEntry.value, 10);
        if (!isNaN(parsed)) return parsed;
    }
    return 0;
}

/**
 * Determine max actions per round using the centralized CharacterSheet engine
 * (respecting activeFormId, with explicit support for numeric/breakdown overrides in base combatstats).
 */
export function getAcciones(entry: TmtCharacterEntry): number {
    const formId = entry.activeFormId || 'base';
    if (formId === 'base') {
        const rawOverride = getStatValue(entry.characterData?.combatstats, 'Acciones por asalto');
        if (rawOverride !== '-') {
            const parsedOverride = parseInt(rawOverride, 10);
            if (!isNaN(parsedOverride) && parsedOverride > 0) return parsedOverride;
        }
    }

    const sheetData = computeCharacterSheetData(entry.characterData || {}, formId);
    const actionsEntry = sheetData.combatStats.find((s) => s.label === 'Acciones por asalto');
    if (actionsEntry) {
        const parsed = parseInt(actionsEntry.value, 10);
        if (!isNaN(parsed) && parsed > 0) return parsed;
    }
    return 1;
}

/**
 * Robustly extract a value from a stat source (Object, StatItem[] from computeCharacterSheetData, or Array of "Key: Value" strings).
 */
export function getStatValue(source: any, label: string): string {
    if (!source) return '-';

    const normalize = (str: string) =>
        str.toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '') // remove accents
            .replace(/[^\w\s]/g, '')         // remove punctuation/special chars
            .trim();

    const target = normalize(label);

    if (Array.isArray(source)) {
        for (const item of source) {
            if (typeof item === 'string') {
                const parts = item.split(':');
                if (parts[0] && normalize(parts[0]) === target) {
                    return parts.slice(1).join(':').trim() || '0';
                }
            } else if (item && typeof item === 'object' && typeof item.label === 'string') {
                if (normalize(item.label) === target) {
                    return getStatDisplayValue(item.value);
                }
            }
        }
        return '-';
    }

    if (typeof source === 'object') {
        const keys = Object.keys(source);
        const match = keys.find((k) => normalize(k) === target);
        if (!match) return '-';
        return getStatDisplayValue(source[match]);
    }

    return '-';
}

/**
 * Opens the Tactic Player Terminal for the given character entry.
 * It prepares the character data in localStorage and opens a new named window.
 */
export function openPlayerTerminal(entry: TmtCharacterEntry): void {
    if (typeof window === 'undefined') return;

    const characterData = entry.characterData;
    if (!characterData) return;

    // Prepare data for TPT to pick up on mount
    localStorage.setItem('shi_tpt_character', JSON.stringify(characterData));

    // Create a unique window name for this character (to focus if already open)
    const windowId = (characterData.alias || characterData.name || entry.id)
        .replace(/[^a-z0-9]/gi, '_')
        .toLowerCase();

    const url = '/recursos/tactic-player-terminal/';
    const win = window.open(url, `tpt_${windowId}`);

    // Some browsers prevent programmatic focus, but we try
    if (win) {
        win.focus();
    }
}
