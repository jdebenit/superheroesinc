import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { adaptWebCharacter } from '../utils/characterAdapter';
import { buildRpgDataLookup, resolveRpgData } from '../utils/loreResolver';
import type { WebCatalogCategory, WebCatalogEntry } from '../components/terminal/utils/webCatalog';

const normalizeKey = (str: string) =>
    str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

const normalizeRpgKey = (id: string) => id.toLowerCase().replace(/[._\s]+/g, '-');

export const GET: APIRoute = async () => {
    const [allCharacters, allLore, allRpg] = await Promise.all([
        getCollection('characters'),
        getCollection('lore'),
        getCollection('rpg'),
    ]);

    const rpgLookup = buildRpgDataLookup(allRpg);
    const seenRpgKeys = new Set<string>();
    const catalog: WebCatalogEntry[] = [];

    // 1. Personajes y Genéricos (colección characters)
    for (const charEntry of allCharacters) {
        if (!charEntry.data.rpgId) continue;
        const rpgData = resolveRpgData(charEntry.data.rpgId, rpgLookup);
        if (!rpgData) continue;

        const key = normalizeRpgKey(charEntry.data.rpgId);
        if (seenRpgKeys.has(key)) continue;
        seenRpgKeys.add(key);

        const adapted = adaptWebCharacter(rpgData);
        if (!adapted.icon && charEntry.data.image) {
            adapted.icon = charEntry.data.image;
        }
        if (!adapted.alias && charEntry.data.alias) {
            adapted.alias = charEntry.data.alias;
        }
        if (!adapted.name && charEntry.data.name) {
            adapted.name = charEntry.data.name;
        }

        const tags = charEntry.data.tags || [];
        const isGeneric = tags.some((t) => normalizeKey(t) === 'generico');
        const category: WebCatalogCategory = isGeneric ? 'generico' : 'personaje';

        catalog.push({
            id: charEntry.data.rpgId,
            name: charEntry.data.name || adapted.name || charEntry.data.rpgId,
            alias: charEntry.data.alias || adapted.alias || undefined,
            category,
            image: charEntry.data.image || adapted.icon || undefined,
            description: charEntry.data.description,
            source: charEntry.data.source,
            tags,
            groups: charEntry.data.groups || [],
            level: adapted.level,
            characterData: adapted,
        });
    }

    // 2. Criaturas y Entidades (colección lore)
    for (const loreEntry of allLore) {
        if (!loreEntry.data.rpgId) continue;
        const rpgData = resolveRpgData(loreEntry.data.rpgId, rpgLookup);
        if (!rpgData) continue;

        const key = normalizeRpgKey(loreEntry.data.rpgId);
        if (seenRpgKeys.has(key)) continue;
        seenRpgKeys.add(key);

        const adapted = adaptWebCharacter(rpgData);
        if (!adapted.icon && loreEntry.data.image) {
            adapted.icon = loreEntry.data.image;
        }
        if (!adapted.name && loreEntry.data.title) {
            adapted.name = loreEntry.data.title;
        }

        const category: WebCatalogCategory =
            loreEntry.data.category === 'criaturas' ? 'criatura' : 'personaje';

        catalog.push({
            id: loreEntry.data.rpgId,
            name: loreEntry.data.title || adapted.name || loreEntry.data.rpgId,
            alias: adapted.alias || undefined,
            category,
            image: loreEntry.data.image || adapted.icon || undefined,
            description: loreEntry.data.description,
            source: loreEntry.data.source,
            tags: loreEntry.data.tags || [],
            groups: [],
            level: adapted.level,
            characterData: adapted,
        });
    }

    // 3. Fichas RPG adicionales no enlazadas directamente desde characters/lore
    for (const rpgEntry of allRpg) {
        const key = normalizeRpgKey(rpgEntry.id);
        if (seenRpgKeys.has(key)) continue;
        seenRpgKeys.add(key);

        const adapted = adaptWebCharacter(rpgEntry.data);
        catalog.push({
            id: rpgEntry.id,
            name: adapted.name || rpgEntry.id,
            alias: adapted.alias || undefined,
            category: 'personaje',
            image: adapted.icon || undefined,
            tags: [],
            groups: [],
            level: adapted.level,
            characterData: adapted,
        });
    }

    catalog.sort((a, b) =>
        (a.alias || a.name).localeCompare(b.alias || b.name, 'es')
    );

    return new Response(JSON.stringify(catalog), {
        headers: {
            'Content-Type': 'application/json',
        },
    });
};
