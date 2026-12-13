import type { PowerDetail } from '../powers';

export const blindaje_natural: PowerDetail = {
    description:
        "Permite activar a voluntad una piel blindada distinta a la humana (quitina osificada, metal orgánico, materia de otros universos, etc.). Mientras permanece blindado suma +50 a FUE y CON (hasta un máximo de 200). Tarda una acción en completarse y no requiere tirada de valor.",
    ranks: [
        { level: "Bajo", text: "Aumenta el daño absorbido físico en +20." },
        { level: "Medio", text: "Aumenta el daño absorbido físico en +40." },
        { level: "Elevado", text: "Aumenta el daño absorbido físico en +60." },
        { level: "Alto", text: "Aumenta el daño absorbido físico en +80 y reduce a la mitad el daño sufrido al embestir." },
        { level: "Cósmico", text: "Aumenta el daño absorbido físico en +100 y no recibe daño al realizar una embestida." },
    ],
    uncontrolled:
        "El blindaje no logra activarse, o se activa causando daños a algún elemento del equipamiento del personaje.",
    positiveExamples:
        "Activación instantánea, aristas en el blindaje que añaden daño adicional, etc.",
    negativeExamples:
        "Los ojos no reciben el aumento de daño absorbido, el blindaje es permanente, no suma +50 a la Fuerza, etc.",
};
