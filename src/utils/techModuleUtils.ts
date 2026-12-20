import type { TechModule } from '../types/character';

/**
 * Extrae el array crudo de módulos tecnológicos desde cualquier formato soportado:
 * - Array actual (`techModules: TechModule[]`)
 * - Objetos legacy (`{ installed: [...] }`, `{ items: [...] }`)
 * - Clave legacy en minúsculas (`techmodules: { items: [...] }` o `techmodules: [...]`)
 */
export function extractRawTechModules(raw: unknown, legacyLower?: unknown): any[] {
    if (Array.isArray(raw)) return raw;
    if (raw && typeof raw === 'object') {
        const obj = raw as Record<string, unknown>;
        if (Array.isArray(obj.installed)) return obj.installed;
        if (Array.isArray(obj.items)) return obj.items;
    }
    if (Array.isArray(legacyLower)) return legacyLower;
    if (legacyLower && typeof legacyLower === 'object') {
        const legacyObj = legacyLower as Record<string, unknown>;
        if (Array.isArray(legacyObj.items)) return legacyObj.items;
        if (Array.isArray(legacyObj.installed)) return legacyObj.installed;
    }
    return [];
}

/**
 * Normaliza cualquier formato de módulos tecnológicos al esquema final `TechModule[]`.
 */
export function normalizeTechModules(raw: unknown, legacyLower?: unknown): TechModule[] {
    return extractRawTechModules(raw, legacyLower)
        .filter((tm): tm is Record<string, any> => Boolean(tm && typeof tm === 'object'))
        .map((tm, idx) => ({
            id:
                tm.id ||
                `tm_${idx}_${(tm.definitionId || tm.name || 'mod')
                    .toString()
                    .toLowerCase()
                    .replace(/[^a-z0-9]/g, '')}`,
            definitionId: tm.definitionId || tm.id || '',
            name: tm.name || '',
            location: tm.location || '',
            notes: tm.notes || '',
            pcCost:
                typeof tm.pcCost === 'number'
                    ? tm.pcCost
                    : typeof tm.cost === 'number'
                      ? tm.cost
                      : 0,
        }));
}
