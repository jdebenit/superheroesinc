import type { PowerDetail } from '../powers';

export const control_del_fuego: PowerDetail = {
    description:
        "Permite irradiar y manipular fuego desde una parte del cuerpo especificada al crear el personaje.",
    ranks: [
        { level: "Bajo", text: "Permite provocar la ignición de materiales combustibles a una distancia máxima igual al Rango en metros." },
        { level: "Medio", text: "Otorga invulnerabilidad al fuego sin necesidad de tiradas, salvo ante temperaturas extremas (explosión de camión cisterna, fuego estelar, etc.)." },
        { level: "Elevado", text: "Proyección de fuego hasta una distancia igual al Rango en metros, causando 1d100 + 50 de daño." },
        { level: "Alto", text: "Permite controlar la intensidad y forma del fuego, causando 1d100 + 75 de daño." },
        { level: "Cósmico", text: "El personaje puede transformarse en fuego, obtiene el poder extra Volar a Rango Alto y causa 1d100 + 100 de daño con sus proyecciones." },
    ],
    important:
        "Incompatible con poderes relacionados con el agua (salvo personajes de origen múltiple). El daño provocado por el fuego se considera de tipo calorífico.",
    uncontrolled:
        "El personaje pierde el control del fuego durante 1d10 asaltos.",
    positiveExamples:
        "Invulnerabilidad a temperaturas extremas al mismo rango, duplica el alcance, etc.",
    negativeExamples:
        "No puede volar, no puede generar fuego por sí mismo, etc.",
};
