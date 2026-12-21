import { APP_VERSIONS } from '../../../data/appVersions';
import { type TmtStore, type TmtCharacterEntry } from '../hooks/tmtTypes';
import { extractVitals } from './tmtLogic';
import { normalizeTechModules } from '../../../utils/techModuleUtils';

export const TMT_STORAGE_KEY = 'shi_tmt_store';
export const TMT_BROADCAST_CHANNEL = 'shi_tmt_channel';

const tmtChannel = typeof window !== 'undefined' ? new BroadcastChannel(TMT_BROADCAST_CHANNEL) : null;

export function buildEmptyStore(): TmtStore {
    return {
        meta: {
            version: APP_VERSIONS.TACTIC_MASTER_TERMINAL,
            savedAt: new Date().toISOString(),
            generator: 'SHI-TMT'
        },
        characters: [],
        groups: [],
        activeCombatGroupIds: [],
        details: {
            name: '',
            description: '',
            notes: ''
        },
        currentTurn: 0,
        currentRound: 1
    };
}


export function normalizeTmtCharacterData(data: any): Record<string, any> {
    if (!data || typeof data !== 'object') return {};

    const normalized: Record<string, any> = { ...data };

    if ('techModules' in normalized || 'techmodules' in normalized) {
        normalized.techModules = normalizeTechModules(normalized.techModules, normalized.techmodules);
        delete normalized.techmodules;
    }

    if (Array.isArray(normalized.transformations)) {
        normalized.transformations = normalized.transformations.map((form: any) =>
            form && typeof form === 'object' ? normalizeTmtCharacterData(form) : form
        );
    }

    if (Array.isArray(normalized.forms)) {
        normalized.forms = normalized.forms.map((form: any) =>
            form && typeof form === 'object' ? normalizeTmtCharacterData(form) : form
        );
    }

    return normalized;
}

/**
 * Pure helper shared by tmtReducer and pushCharacterToTmt to add or update a character entry.
 * Preserves existing groupIds and ID (unless an explicit ID is provided).
 */
export function upsertTmtCharacter(
    characters: TmtCharacterEntry[],
    rawCharacterData: Record<string, any>,
    role: 'pj' | 'pnj',
    explicitId?: string,
    initialGroupIds?: string[]
): { characters: TmtCharacterEntry[]; entry: TmtCharacterEntry } {
    const characterData = normalizeTmtCharacterData(rawCharacterData);

    const existingIdx = characters.findIndex(
        (c) =>
            c.role === role &&
            ((c.characterData?.name && c.characterData.name === characterData?.name) ||
                (c.characterData?.alias && c.characterData.alias === characterData?.alias))
    );

    const id =
        explicitId ||
        (existingIdx >= 0
            ? characters[existingIdx].id
            : 'tmt_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7));

    const existingGroupIds = existingIdx >= 0 ? characters[existingIdx].groupIds : [];
    const mergedGroupIds = Array.from(new Set([...existingGroupIds, ...(initialGroupIds || [])]));

    const existingFormId = existingIdx >= 0 ? (characters[existingIdx].activeFormId || 'base') : 'base';
    const { maxH, maxM, maxV } = extractVitals(characterData, existingFormId);
    const entry: TmtCharacterEntry = {
        id,
        role,
        addedAt: new Date().toISOString(),
        characterData,
        groupIds: mergedGroupIds,
        history: [],
        activeFormId: existingFormId,
        combatNote: existingIdx >= 0 ? (characters[existingIdx].combatNote || '') : '',
        maxHealth: maxH,
        currentHealth: maxH,
        maxMental: maxM,
        currentMental: maxM,
        maxWillpower: maxV,
        currentWillpower: maxV
    };

    const nextCharacters = [...characters];
    if (existingIdx >= 0) {
        nextCharacters[existingIdx] = entry;
    } else {
        nextCharacters.push(entry);
    }

    return { characters: nextCharacters, entry };
}

export function sanitizeStore(parsed: any): TmtStore {
    const empty = buildEmptyStore();
    if (!parsed || typeof parsed !== 'object') return empty;

    const sanitized: TmtStore = {
        meta: {
            ...empty.meta,
            ...(parsed.meta || {}),
            version: APP_VERSIONS.TACTIC_MASTER_TERMINAL
        },
        characters: Array.isArray(parsed.characters) ? parsed.characters : [],
        groups: Array.isArray(parsed.groups) ? parsed.groups : [],
        activeCombatGroupIds: Array.isArray(parsed.activeCombatGroupIds) ? parsed.activeCombatGroupIds : [],
        details: {
            ...empty.details,
            ...(parsed.details || {})
        },
        currentTurn: typeof parsed.currentTurn === 'number' ? parsed.currentTurn : empty.currentTurn,
        currentRound: typeof parsed.currentRound === 'number' ? parsed.currentRound : empty.currentRound
    };


    sanitized.characters = sanitized.characters.map(c => {
        const normalizedCharData = normalizeTmtCharacterData(c.characterData);
        const activeFormId = typeof c.activeFormId === 'string' && c.activeFormId ? c.activeFormId : 'base';
        const { maxH, maxM, maxV } = extractVitals(normalizedCharData, activeFormId);
        
        return {
            ...c,
            characterData: normalizedCharData,
            activeFormId,
            groupIds: Array.isArray(c.groupIds) ? c.groupIds : [],
            usedActions: typeof c.usedActions === 'number' ? c.usedActions : 0,
            history: Array.isArray(c.history) ? c.history : [],
            combatNote: typeof c.combatNote === 'string' ? c.combatNote : '',
            maxHealth: c.maxHealth || maxH,
            currentHealth: typeof c.currentHealth === 'number' ? c.currentHealth : maxH,
            maxMental: c.maxMental || maxM,
            currentMental: typeof c.currentMental === 'number' ? c.currentMental : maxM,
            maxWillpower: c.maxWillpower || maxV,
            currentWillpower: typeof c.currentWillpower === 'number' ? c.currentWillpower : maxV
        };
    });


    return sanitized;
}

export function readFromStorage(): TmtStore {
    try {
        const raw = localStorage.getItem(TMT_STORAGE_KEY);
        if (!raw) return buildEmptyStore();
        return sanitizeStore(JSON.parse(raw));
    } catch {
        return buildEmptyStore();
    }
}

export function writeToStorage(store: TmtStore): void {
    try {
        const updated: TmtStore = {
            ...store,
            meta: {
                ...store.meta,
                version: APP_VERSIONS.TACTIC_MASTER_TERMINAL,
                savedAt: new Date().toISOString()
            }
        };
        localStorage.setItem(TMT_STORAGE_KEY, JSON.stringify(updated, null, 2));
    } catch (e) {
        console.error('[TMT] Error writing to localStorage:', e);
    }
}

/**
 * Pushes a character JSON into the TMT localStorage store.
 * Safe to call from outside React (e.g. event handlers in CharacterViewer).
 * Returns the ID of the newly created entry.
 */
export function pushCharacterToTmt(
    characterData: Record<string, any>,
    role: 'pj' | 'pnj' = 'pj'
): string {
    const store = readFromStorage();
    const { characters, entry } = upsertTmtCharacter(store.characters, characterData, role);
    store.characters = characters;

    writeToStorage(store);
    broadcastSync(entry.id);
    return entry.id;
}

export function broadcastSync(id?: string) {
    tmtChannel?.postMessage({ type: 'SYNC_CHARACTER', id });
}

/**
 * Validates that a ?session= URL is a safe same-origin relative path to a JSON file.
 */
export function isSafeSessionUrl(url?: string | null): url is string {
    if (!url || typeof url !== 'string') return false;
    const trimmed = url.trim();
    if (!trimmed.startsWith('/') || trimmed.startsWith('//')) return false;
    if (trimmed.includes('..') || /[\r\n]/.test(trimmed)) return false;
    return trimmed.toLowerCase().endsWith('.json');
}
