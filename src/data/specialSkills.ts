/**
 * Definiciones de habilidades de aprendizaje para Superhéroes INC.
 * 
 * Las habilidades de aprendizaje son más específicas que las generales y algunas
 * requieren especificación adicional (ej: Otro idioma: Inglés)
 */

export interface SpecialSkillDefinition {
    id: string;
    name: string;
    requiresSpecification?: boolean;  // Si requiere campo personalizable
    specificationLabel?: string;      // Label para el campo (ej: "Idioma", "Ciencia")
    specificationPlaceholder?: string; // Placeholder del input
    description?: string;
    formula?: (stats: { [key: string]: number }) => number;
    formulaText?: string;
    category: 'combat' | 'technical' | 'knowledge' | 'social' | 'other' | 'exclusive';
    type?: 'cac' | 'distance' | 'both';
    allowedCriteria?: { origin?: string; subtype?: string }[]; // New field for restrictions
}

export const SPECIAL_SKILLS: SpecialSkillDefinition[] = [
    // ==========================================
    // COMBATE
    // ==========================================
    {
        id: 'arcos',
        name: 'Arcos / Ballestas',
        category: 'combat',
        type: 'distance',
        formula: (stats) => (2 * stats['percepcion']) / 3,
        formulaText: '(2xPER)/3',
        description: 'Arcos, Ballestas'
    },
    {
        id: 'armas_cortas',
        name: 'Armas cortas',
        category: 'combat',
        type: 'distance',
        formula: (stats) => (2 * stats['percepcion']) / 3,
        formulaText: '(2xPER)/3',
        description: 'Pistolas, revólveres'
    },
    {
        id: 'armas_largas',
        name: 'Armas largas',
        category: 'combat',
        type: 'distance',
        formula: (stats) => (2 * stats['percepcion']) / 3,
        formulaText: '(2xPER)/3',
        description: 'Rifles, escopetas, subfusiles'
    },
    {
        id: 'armas_militares',
        name: 'Armas militares',
        category: 'combat',
        type: 'distance',
        formula: (stats) => stats['percepcion'] / 3,
        formulaText: 'PER/3',
        description: 'Armas pesadas, artillería'
    },
    {
        id: 'armas_blancas',
        name: 'Armas blancas',
        category: 'combat',
        type: 'cac',
        formula: (stats) => (stats['agilidad'] + stats['percepcion']) / 3,
        formulaText: '(AGI+PER)/3',
        description: 'Espadas, cuchillos, hachas'
    },
    {
        id: 'arma_especial',
        name: 'Arma Especial',
        requiresSpecification: true,
        specificationLabel: 'Arma',
        specificationPlaceholder: 'Ej: Escudo, Cerbatana, Látigo...',
        category: 'combat',
        type: 'both',
        formula: (stats) => (2 * stats['percepcion']) / 3,
        formulaText: '(2xPER)/3',
    },
    {
        id: 'explosivos',
        name: 'Explosivos',
        category: 'combat',
        formula: (stats) => stats['inteligencia'] / 2,
        formulaText: 'INT/2',
        description: 'Manipular y crear explosivos'
    },
    {
        id: 'trampas',
        name: 'Trampas',
        category: 'combat',
        formula: (stats) => stats['inteligencia'] / 2,
        formulaText: 'INT/2',
        description: 'Detectar, desarmar y crear trampas'
    },

    // ==========================================
    // CONOCIMIENTO
    // ==========================================
    {
        id: 'ciencia',
        name: 'Ciencia',
        requiresSpecification: true,
        specificationLabel: 'Campo científico',
        specificationPlaceholder: 'Ej: Física, Química, Biología...',
        category: 'knowledge',
        formula: (stats) => stats['inteligencia'] / 3,
        formulaText: 'INT/3'
    },
    {
        id: 'farmacologia',
        name: 'Farmacología',
        category: 'knowledge',
        formula: (stats) => stats['inteligencia'] / 2,
        formulaText: 'INT/2',
        description: 'Conocimiento de drogas, venenos y medicamentos'
    },
    {
        id: 'medicina',
        name: 'Medicina',
        category: 'knowledge',
        formula: (stats) => stats['inteligencia'] / 3,
        formulaText: 'INT/3',
        description: 'Medicina general'
    },
    {
        id: 'especialidad',
        name: 'Medicina Especialidad',
        requiresSpecification: true,
        specificationLabel: 'Campo médico',
        specificationPlaceholder: 'Ej: Cirugía, Oncologia, Inmunología...',
        category: 'knowledge',
        formula: (stats) => stats['inteligencia'] / 2,
        formulaText: 'INT/2',
    },

    // ==========================================
    // TÉCNICAS
    // ==========================================
    {
        id: 'artesania',
        name: 'Artesanía',
        requiresSpecification: true,
        specificationLabel: 'Disciplina',
        specificationPlaceholder: 'Ej: Herreria, carpintería, sastreria...',
        category: 'technical',
        formula: (stats) => stats['percepcion'] / 2,
        formulaText: 'PER/2'
    },
    {
        id: 'cerrajeria',
        name: 'Cerrajería',
        category: 'technical',
        formula: (stats) => stats['inteligencia'] / 2,
        formulaText: 'INT/2',
        description: 'Cerraduras electronicas, alarmas, cierres laser'
    },
    {
        id: 'cibernetica',
        name: 'Cibernética',
        category: 'technical',
        formula: (stats) => stats['inteligencia'] / 2,
        formulaText: 'INT/2',
        description: 'Creación y reparación de sistemas informático-electronico muy complejos'
    },
    {
        id: 'conducir',
        name: 'Conducir',
        requiresSpecification: true,
        specificationLabel: 'Vehiculo',
        specificationPlaceholder: 'Ej: Coche, moto, avion, barco...',
        category: 'technical',
        formula: (stats) => (stats['inteligencia'] + stats['percepcion']) / 4,
        formulaText: '(INT+PER)/4',
    },
    {
        id: 'computadoras',
        name: 'Computadoras / Comunicaciones',
        category: 'technical',
        formula: (stats) => stats['inteligencia'] / 2,
        formulaText: 'INT/2',
        description: 'Programación, hacking, sistemas'
    },
    {
        id: 'mecanica',
        name: 'Mecánica',
        category: 'technical',
        formula: (stats) => stats['inteligencia'] / 2,
        formulaText: 'INT/2',
        description: 'Reparación y mantenimiento de maquinaria'
    },

    // ==========================================
    // SOCIAL
    // ==========================================
    {
        id: 'interpretar',
        name: 'Interpretar',
        requiresSpecification: true,
        specificationLabel: 'Especialidad',
        specificationPlaceholder: 'Ej: Drama, música, danza...',
        category: 'social',
        formula: (stats) => (stats['apariencia'] + stats['percepcion']) / 3,
        formulaText: '(APR+PER)/3'
    },
    {
        id: 'otro_idioma',
        name: 'Otro idioma',
        requiresSpecification: true,
        specificationLabel: 'Idioma',
        specificationPlaceholder: 'Ej: Inglés, Francés, Alemán...',
        category: 'social',
        formula: (stats) => stats['inteligencia'] / 3,
        formulaText: 'INT/3'
    },
    {
        id: 'robar',
        name: 'Robar',
        category: 'social',
        formula: (stats) => stats['agilidad'] / 2,
        formulaText: 'AGI/2',
        description: 'Sustraer objetos sin que el propietario lo detecte'
    },

    // ==========================================
    // OTRAS
    // ==========================================
    {
        id: 'nadar',
        name: 'Nadar / Bucear',
        category: 'other',
        formula: (stats) => (stats['fuerza'] + stats['agilidad']) / 2,
        formulaText: '(FUE+AGI)/2',
        description: 'Nadar y bucear'
    },
    {
        id: 'montar',
        name: 'Montar Animal',
        requiresSpecification: true,
        specificationLabel: 'Animal',
        specificationPlaceholder: 'Ej: Caballo, Camello, Grifo...',
        category: 'other',
        formula: (stats) => stats['agilidad'] / 2,
        formulaText: 'AGI/2',
    },
    {
        id: 'rastrear',
        name: 'Rastrear',
        category: 'other',
        formula: (stats) => (stats['inteligencia'] + stats['percepcion']) / 4,
        formulaText: '(INT+PER)/4',
        description: 'Seguir huellas, encontrar pistas'
    },
    {
        id: 'supervivencia',
        name: 'Supervivencia',
        requiresSpecification: true,
        specificationLabel: 'Entorno',
        specificationPlaceholder: 'Ej: Bosque, Bajos fondos...',
        category: 'other',
        formula: (stats) => stats['inteligencia'] / 2,
        formulaText: 'INT/2',
    },
    {
        id: 'trato_animal',
        name: 'Trato animal',
        requiresSpecification: true,
        specificationLabel: 'Clase de animal',
        specificationPlaceholder: 'Ej: Aves rapaces, animales de trabajo...',
        category: 'other',
        formula: (stats) => (stats['voluntad'] + stats['inteligencia']) / 4,
        formulaText: '(VOL+INT)/4',
    },


    // ==========================================
    // EXCLUSIVAS
    // ==========================================
    {
        id: 'magia',
        name: 'Magia',
        category: 'exclusive',
        formula: (stats) => (stats['inteligencia'] + stats['percepcion']) / 2,
        formulaText: '(INT+PER)/2',
        description: 'Capacidad para lanzar hechizos',
        allowedCriteria: [{ origin: 'Arcano' }, { subtype: 'Poseído' }]
    },
    {
        id: 'artes_marciales',
        name: 'Artes Marciales',
        category: 'exclusive',
        formula: (stats) => (stats['agilidad'] + stats['percepcion']) / 3,
        formulaText: '(AGI+PER)/3',
        description: 'Combate cuerpo a cuerpo sin armas',
        allowedCriteria: [
            { subtype: 'Artista Marcial' },
            { subtype: 'Artista Marcial con Chi' }// Assuming this exists or mapping to generic if needed, user said "con chi y sin chi" but origin defs might differ.
            // Checking originDefinitions.ts: "Artista Marcial" and "Artista Marcial con Chi" are the keys.
            // User said "solo por Artistas marciales con chi y sin chi". The subtype "Artista Marcial" likely corresponds to "sin chi" or generic.
        ]
    },
    {
        id: 'artesania_arcana',
        name: 'Artesania Arcana',
        category: 'exclusive',
        formula: (stats) => (stats['inteligencia'] + stats['percepcion']) / 3,
        formulaText: '(INT+PER)/3',
        description: 'Impresión de voluntad en objetos',
        allowedCriteria: [{ origin: 'Arcano' }]
    },
    {
        id: 'contemplacion',
        name: 'Contemplación',
        category: 'exclusive',
        formula: (stats) => stats['voluntad'] / 2,
        formulaText: 'VOL/2',
        description: 'Centrar su voluntad en una canalización de hechizo o de chi',
        allowedCriteria: [
            { origin: 'Arcano' },
            { subtype: 'Artista Marcial con Chi' }
        ]
    },
    {
        id: 'forjador_artefactos',
        name: 'Forjador de Artefactos',
        category: 'exclusive',
        formula: (stats) => (stats['inteligencia'] + stats['voluntad']) / 3,
        formulaText: '(INT+VOL)/3',
        description: 'Creación y reparación de artefactos',
        allowedCriteria: [{ subtype: 'Inventor o forjador' }]
    },
    {
        id: 'sistemas_armamento',
        name: 'Sistemas de Armamento',
        category: 'exclusive',
        type: 'both',
        formula: (stats) => stats['percepcion'] / 2,
        formulaText: 'PER/2',
        description: 'Permite operar armas en tecnoarmaduras, tecnoimplantes y tecnovehiculos',
        allowedCriteria: [
            { subtype: 'Tecnoarmadura' },
            { subtype: 'Tecnovehículo' },
            { subtype: 'Cyborg' }
        ]
    },
    {
        id: 'tecnoarmadura',
        name: 'Tecnoarmadura / Tecnovehiculo',
        category: 'exclusive',
        formula: (stats) => (stats['inteligencia'] + stats['percepcion']) / 3,
        formulaText: '(INT+PER)/3',
        description: 'Manejo de tecnoarmaduras de combate y tecnovehiculos',
        allowedCriteria: [
            { subtype: 'Tecnoarmadura' },
            { subtype: 'Tecnovehículo' }
        ]
    },
];

// Helper para obtener categorías únicas
export const SKILL_CATEGORIES = {
    combat: 'Combate',
    technical: 'Técnicas',
    knowledge: 'Conocimiento',
    social: 'Social',
    other: 'Otras',
    exclusive: 'Exclusivas'
} as const;

// Helper para agrupar habilidades por categoría
export function getSkillsByCategory() {
    const grouped: { [key: string]: SpecialSkillDefinition[] } = {};

    SPECIAL_SKILLS.forEach(skill => {
        if (!grouped[skill.category]) {
            grouped[skill.category] = [];
        }
        grouped[skill.category].push(skill);
    });

    return grouped;
}


type OriginRecord = Record<string, string[] | undefined>;

interface CharacterOriginLike {
    origin?: { items?: OriginRecord[] };
    origins?: OriginRecord[];
    liberadoParams?: {
        gifts?: string[];
        gift?: string;
    };
}

/**
 * Comprueba si el personaje es un Liberado y tiene el don "Conocimiento de las esferas"
 */
export function hasConocimientoEsferas(characterData?: CharacterOriginLike | null): boolean {
    if (!characterData) return false;
    const origins = characterData.origin?.items || characterData.origins || [];
    const isLiberado = origins.some((item) => {
        const originName = Object.keys(item)[0];
        if (typeof originName === 'string' && originName.startsWith('Liberado')) return true;
        const content = item[originName];
        return Array.isArray(content) && content.some((s) => typeof s === 'string' && s.startsWith('Liberado'));
    });
    if (!isLiberado) return false;

    const gifts = characterData.liberadoParams?.gifts;
    if (Array.isArray(gifts)) {
        return gifts.includes('conocimiento_esferas');
    }
    return characterData.liberadoParams?.gift === 'conocimiento_esferas';
}

/**
 * Determina si una habilidad especial está permitida según los orígenes y condiciones especiales del personaje
 */
export function isSkillAllowed(
    skill: Pick<SpecialSkillDefinition, 'id' | 'allowedCriteria'> | null | undefined,
    originItems: OriginRecord[] = [],
    characterData?: CharacterOriginLike | null,
): boolean {
    if (!skill) return false;
    // Si la habilidad es Magia y el personaje es un Liberado con Conocimiento de las esferas, tiene acceso
    if (skill.id === 'magia' && characterData && hasConocimientoEsferas(characterData)) {
        return true;
    }

    if (!skill.allowedCriteria || skill.allowedCriteria.length === 0) return true;

    return skill.allowedCriteria.some((criteria) => {
        if (criteria.origin) {
            const hasOrigin = originItems.some(item => Object.keys(item)[0] === criteria.origin);
            if (!hasOrigin) return false;
        }

        if (criteria.subtype) {
            const hasSubtype = originItems.some(item => {
                const originName = Object.keys(item)[0];
                const subtypes = item[originName];
                return Array.isArray(subtypes) && (
                    subtypes.includes(criteria.subtype!)
                );
            });
            if (!hasSubtype) return false;
        }

        return true;
    });
}
