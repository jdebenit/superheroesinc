
export interface Spell {
    id: string;
    name: string;
    cost: string; // e.g. "75"
    requirements: string;
    description?: string; // Optional for now
    options?: string[];
    maxRank: number;
    hasRequirements: boolean;
    book?: string;
    page?: number;
}

export const BOOK_URLS: Record<string, string> = {
    "Superhéroes INC. Tercera Edición": "https://suseyaediciones.com/producto/superheroes-inc-3a/",
    "Héroe Agenda: Sobrenaturales y Arcanos": "https://suseyaediciones.com/producto/heroe-agenda-sobrenaturales-y-arcanos/",
};

export interface SpellDetail {
    description: string;
    ranks: string[];
    mastery?: string;
}

const BOOK_BASICO = "Superhéroes INC. Tercera Edición";
const BOOK_HEROE_AGENDA = "Héroe Agenda: Sobrenaturales y Arcanos";

export const SPELLS: Spell[] = [
    {
        id: "abrir_portales",
        name: "Abrir Portales",
        cost: "35",
        requirements: "No especificado",
        maxRank: 5,
        hasRequirements: false,
        book: BOOK_BASICO,
        page: 184
    },
    {
        id: "animar_objetos",
        name: "Animar Objetos",
        cost: "75",
        requirements: "No especificado",
        maxRank: 5,
        hasRequirements: false,
        book: BOOK_BASICO,
        page: 185
    },
    {
        id: "anular_conjuros",
        name: "Anular Conjuros",
        cost: "100",
        requirements: "No especificado",
        maxRank: 6,
        hasRequirements: false,
        book: BOOK_BASICO,
        page: 185
    },
    {
        id: "cadenas_del_tartaro",
        name: "Cadenas del Tártaro",
        cost: "90",
        requirements: "No especificado",
        maxRank: 1,
        hasRequirements: false,
        book: BOOK_BASICO,
        page: 186
    },
    {
        id: "consumir_energia_magica",
        name: "Consumir energía mágica",
        cost: "85",
        requirements: "Rango 1 en Envejecimiento acelerado y rango 5 en Controlar espíritu.",
        maxRank: 5,
        hasRequirements: true,
        book: BOOK_HEROE_AGENDA,
        page: 140
    },
    {
        id: "controlar_espiritu",
        name: "Controlar Espíritu",
        cost: "65",
        requirements: "No especificado",
        maxRank: 5,
        hasRequirements: false,
        book: BOOK_BASICO,
        page: 186
    },
    {
        id: "crear_ilusiones",
        name: "Crear Ilusiones",
        cost: "25",
        requirements: "No especificado",
        maxRank: 5,
        hasRequirements: false,
        book: BOOK_BASICO,
        page: 187
    },
    {
        id: "crear_realidad_periferica",
        name: "Crear realidad periférica",
        cost: "75",
        requirements: "Maestría en Escudos místicos y rango 5 en Abrir portales.",
        maxRank: 5,
        hasRequirements: true,
        book: BOOK_HEROE_AGENDA,
        page: 140
    },
    {
        id: "curacion",
        name: "Curación",
        cost: "50",
        requirements: "No especificado",
        maxRank: 5,
        hasRequirements: false,
        book: BOOK_BASICO,
        page: 187
    },
    {
        id: "encantar_objetos",
        name: "Encantar Objetos",
        cost: "50",
        requirements: "No especificado",
        maxRank: 10,
        hasRequirements: false,
        book: BOOK_BASICO,
        page: 188
    },
    {
        id: "envejecimiento_acelerado",
        name: "Envejecimiento Acelerado",
        cost: "300",
        requirements: "No especificado",
        maxRank: 1,
        hasRequirements: false,
        book: BOOK_BASICO,
        page: 188
    },
    {
        id: "escudos_misticos",
        name: "Escudos Místicos",
        cost: "25",
        requirements: "No especificado",
        maxRank: 10,
        hasRequirements: false,
        book: BOOK_BASICO,
        page: 189
    },
    {
        id: "inmaterializar_cuerpo",
        name: "Inmaterializar cuerpo",
        cost: "25",
        requirements: "Al menos rango 3 en Proyección Astral.",
        maxRank: 5,
        hasRequirements: true,
        book: BOOK_HEROE_AGENDA,
        page: 141
    },
    {
        id: "invocar_animales",
        name: "Invocar Animales",
        cost: "35",
        requirements: "No especificado",
        maxRank: 7,
        hasRequirements: false,
        book: BOOK_BASICO,
        page: 189
    },
    {
        id: "invocar_elemento",
        name: "Invocar Elemento",
        cost: "50",
        options: ["Agua", "Fuego", "Clima", "Tierra"],
        requirements: "No especificado",
        maxRank: 4,
        hasRequirements: false,
        book: BOOK_BASICO,
        page: 190
    },
    {
        id: "invocar_espiritu",
        name: "Invocar Espíritu",
        cost: "35",
        requirements: "No especificado",
        maxRank: 4,
        hasRequirements: false,
        book: BOOK_BASICO,
        page: 190
    },
    {
        id: "invocar_espiritu_totemico",
        name: "Invocar Espíritu Totémico",
        cost: "35",
        options: ["Fuerza", "Agilidad", "Inteligencia", "Percepción"],
        requirements: "No especificado",
        maxRank: 8,
        hasRequirements: false,
        book: BOOK_BASICO,
        page: 191
    },
    {
        id: "levitar",
        name: "Levitar",
        cost: "25",
        requirements: "No especificado",
        maxRank: 5,
        hasRequirements: false,
        book: BOOK_BASICO,
        page: 192
    },
    {
        id: "liberar_retonos",
        name: "Liberar retoños",
        cost: "60",
        requirements: "Al menos rango 1 en Transformación de materiales o rango 2 en Animar objetos.",
        maxRank: 5,
        hasRequirements: true,
        book: BOOK_HEROE_AGENDA,
        page: 141
    },
    {
        id: "maldecir",
        name: "Maldecir",
        cost: "80",
        requirements: "Al menos rango 4 en Metamorfosis Oscura y rango 9 en Encantar Objetos.",
        maxRank: 7,
        hasRequirements: true,
        book: BOOK_HEROE_AGENDA,
        page: 141
    },
    {
        id: "metamorfosis_oscura",
        name: "Metamorfosis Oscura",
        cost: "85",
        requirements: "No especificado",
        maxRank: 4,
        hasRequirements: false,
        book: BOOK_BASICO,
        page: 193
    },
    {
        id: "paralizar",
        name: "Paralizar",
        cost: "35",
        requirements: "No especificado",
        maxRank: 4,
        hasRequirements: false,
        book: BOOK_HEROE_AGENDA,
        page: 142
    },
    {
        id: "percepcion_magica",
        name: "Percepción Mágica",
        cost: "35",
        requirements: "No especificado",
        maxRank: 5,
        hasRequirements: false,
        book: BOOK_BASICO,
        page: 193
    },
    {
        id: "proteccion",
        name: "Protección",
        cost: "80",
        requirements: "No especificado",
        maxRank: 1,
        hasRequirements: false,
        book: BOOK_BASICO,
        page: 194
    },
    {
        id: "proyeccion_de_energia_magica",
        name: "Proyección de Energía Mágica",
        cost: "25",
        requirements: "No especificado",
        maxRank: 10,
        hasRequirements: false,
        book: BOOK_BASICO,
        page: 194
    },
    {
        id: "proyeccion_del_cuerpo_astral",
        name: "Proyección del Cuerpo Astral",
        cost: "75",
        requirements: "No especificado",
        maxRank: 5,
        hasRequirements: false,
        book: BOOK_BASICO,
        page: 194
    },
    {
        id: "pseudo_psi",
        name: "Pseudo Psi",
        cost: "35",
        requirements: "No especificado",
        maxRank: 4,
        hasRequirements: false,
        book: BOOK_BASICO,
        page: 195
    },
    {
        id: "revivir_muertos",
        name: "Revivir Muertos",
        cost: "75",
        requirements: "No especificado",
        maxRank: 5,
        hasRequirements: false,
        book: BOOK_BASICO,
        page: 195
    },
    {
        id: "transformar_materiales",
        name: "Transformar Materiales",
        cost: "100",
        requirements: "No especificado",
        maxRank: 1,
        hasRequirements: false,
        book: BOOK_BASICO,
        page: 196
    },
    {
        id: "vedar_entrada",
        name: "Vedar Entrada",
        cost: "75",
        requirements: "No especificado",
        maxRank: 1,
        hasRequirements: false,
        book: BOOK_BASICO,
        page: 196
    },
    {
        id: "viajar_en_el_tiempo",
        name: "Viajar en el Tiempo",
        cost: "150",
        requirements: "Se necesita tener al menos Maestría en Abrir Portales. Además para arcanos que no tengan una vinculación con el Cronos Supremo serán necesarios tener todos conjuros del libro básico al máximo rango para poder aprender a dominar este hechizo.",
        maxRank: 4,
        hasRequirements: true,
        book: BOOK_HEROE_AGENDA,
        page: 142
    }
];
