import { type TmtCharacterEntry } from '../hooks/tmtTypes';

export type WebCatalogCategory = 'personaje' | 'generico' | 'criatura';

export interface WebCatalogEntry {
    id: string;
    name: string;
    alias?: string;
    category: WebCatalogCategory;
    image?: string;
    description?: string;
    source?: string;
    tags?: string[];
    groups?: string[];
    level?: number | string;
    characterData: Record<string, any>;
}

let cachedCatalog: WebCatalogEntry[] | null = null;
let pendingRequest: Promise<WebCatalogEntry[]> | null = null;

export async function fetchWebCatalog(): Promise<WebCatalogEntry[]> {
    if (cachedCatalog) return cachedCatalog;
    if (pendingRequest) return pendingRequest;

    pendingRequest = fetch('/rpg-catalog.json')
        .then(async (res) => {
            if (!res.ok) {
                throw new Error(`HTTP ${res.status} al cargar el catálogo web`);
            }
            const data = await res.json();
            if (!Array.isArray(data)) {
                throw new Error('Formato de catálogo inválido');
            }
            cachedCatalog = data;
            return data;
        })
        .finally(() => {
            pendingRequest = null;
        });

    return pendingRequest;
}

const normalizeSearch = (str: string) =>
    (str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

export function filterWebCatalog(
    entries: WebCatalogEntry[],
    query: string,
    category: 'all' | WebCatalogCategory
): WebCatalogEntry[] {
    const normQuery = normalizeSearch(query);

    return entries.filter((entry) => {
        if (category !== 'all' && entry.category !== category) {
            return false;
        }
        if (!normQuery) return true;

        const haystack = [
            entry.name,
            entry.alias || '',
            entry.description || '',
            entry.source || '',
            ...(entry.tags || []),
            ...(entry.groups || []),
        ]
            .map(normalizeSearch)
            .join(' ');

        return haystack.includes(normQuery);
    });
}

/**
 * Counts how many characters in the TMT session match this catalog entry (base or numbered copies).
 */
export function countCatalogEntryInSession(
    entry: WebCatalogEntry,
    sessionCharacters: TmtCharacterEntry[],
    role: 'pj' | 'pnj'
): number {
    const baseName = (entry.characterData?.alias || entry.characterData?.name || entry.alias || entry.name || '').trim();
    if (!baseName) return 0;
    const escaped = baseName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const copyRegex = new RegExp(`^${escaped}(?: #\\d+)?$`, 'i');

    return sessionCharacters.filter((c) => {
        if (c.role !== role) return false;
        const cName = (c.characterData?.alias || c.characterData?.name || '').trim();
        return copyRegex.test(cName);
    }).length;
}

/**
 * Prepares character data for importing a numbered copy (e.g. "Agente de Policía #2")
 * so the GM can add multiple instances of the same creature or generic NPC without overwriting.
 */
export function buildCopyCharacterData(
    entry: WebCatalogEntry,
    sessionCharacters: TmtCharacterEntry[],
    role: 'pj' | 'pnj'
): Record<string, any> {
    const cloned = JSON.parse(JSON.stringify(entry.characterData));
    const baseAlias = (cloned.alias || '').trim();
    const baseName = (cloned.name || entry.name || '').trim();
    const primaryLabel = baseAlias || baseName;

    const existingNames = new Set(
        sessionCharacters
            .filter((c) => c.role === role)
            .map((c) => (c.characterData?.alias || c.characterData?.name || '').trim().toLowerCase())
    );

    let copyIndex = 2;
    while (existingNames.has(`${primaryLabel} #${copyIndex}`.toLowerCase())) {
        copyIndex++;
    }

    if (baseAlias) {
        cloned.alias = `${baseAlias} #${copyIndex}`;
    }
    if (baseName) {
        cloned.name = `${baseName} #${copyIndex}`;
    } else {
        cloned.name = `${primaryLabel} #${copyIndex}`;
    }

    return cloned;
}
