import { APP_VERSIONS } from '../../../data/appVersions';
import { type TmtStore, type TmtCharacterEntry } from '../hooks/tmtTypes';
import { extractVitals } from './tmtLogic';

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


function normalizeTechModulesField(raw: any, legacyLower?: any): any[] {
    let list: any[] = [];
    if (Array.isArray(raw)) {
        list = raw;
    } else if (Array.isArray(raw?.installed)) {
        list = raw.installed;
    } else if (Array.isArray(raw?.items)) {
        list = raw.items;
    } else if (Array.isArray(legacyLower?.items)) {
        list = legacyLower.items;
    } else if (Array.isArray(legacyLower)) {
        list = legacyLower;
    }

    return list
        .filter((tm) => tm && typeof tm === 'object')
        .map((tm: any, idx: number) => ({
            id: tm.id || `tm_${idx}_${(tm.definitionId || tm.name || 'mod').toString().toLowerCase().replace(/[^a-z0-9]/g, '')}`,
            definitionId: tm.definitionId || tm.id || '',
            name: tm.name || '',
            location: tm.location || '',
            notes: tm.notes || '',
            pcCost: typeof tm.pcCost === 'number' ? tm.pcCost : (typeof tm.cost === 'number' ? tm.cost : 0)
        }));
}

export function normalizeTmtCharacterData(data: any): Record<string, any> {
    if (!data || typeof data !== 'object') return {};

    const normalized: Record<string, any> = { ...data };

    if ('techModules' in normalized || 'techmodules' in normalized) {
        normalized.techModules = normalizeTechModulesField(normalized.techModules, normalized.techmodules);
        delete normalized.techmodules;
    }

    if (Array.isArray(normalized.transformations)) {
        normalized.transformations = normalized.transformations.map((form: any) =>
            form && typeof form === 'object' ? normalizeTmtCharacterData(form) : form
        );
    }

    return normalized;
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
        const { maxH, maxM, maxV } = extractVitals(normalizedCharData);
        
        return {
            ...c,
            characterData: normalizedCharData,
            groupIds: Array.isArray(c.groupIds) ? c.groupIds : [],
            usedActions: typeof c.usedActions === 'number' ? c.usedActions : 0,
            history: Array.isArray(c.history) ? c.history : [],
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
    const normalizedData = normalizeTmtCharacterData(characterData);
    const store = readFromStorage();

    // De-duplicate: if same character (same name or alias) already exists as same role, update it
    const existingIdx = store.characters.findIndex(
        (c) =>
            c.role === role &&
            ((c.characterData?.name && c.characterData.name === normalizedData?.name) ||
             (c.characterData?.alias && c.characterData.alias === normalizedData?.alias))
    );

    const id =
        existingIdx >= 0
            ? store.characters[existingIdx].id
            : 'tmt_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

    const entry: TmtCharacterEntry = {
        id,
        role,
        addedAt: new Date().toISOString(),
        characterData: normalizedData,
        groupIds: existingIdx >= 0 ? store.characters[existingIdx].groupIds : [],
        history: [] // New characters always start with clean history
    };

    // Auto-detect max stats for the new entry
    const { maxH, maxM, maxV } = extractVitals(normalizedData);
    entry.maxHealth = maxH;
    entry.currentHealth = maxH;
    entry.maxMental = maxM;
    entry.currentMental = maxM;
    entry.maxWillpower = maxV;
    entry.currentWillpower = maxV;


    if (existingIdx >= 0) {
        store.characters[existingIdx] = entry;
    } else {
        store.characters.push(entry);
    }

    writeToStorage(store);
    broadcastSync(id);
    return id;
}

export function broadcastSync(id?: string) {
    tmtChannel?.postMessage({ type: 'SYNC_CHARACTER', id });
}
