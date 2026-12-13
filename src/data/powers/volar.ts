import type { PowerDetail } from '../powers';

export const volar: PowerDetail = {
    description:
        "Permite desafiar la gravedad y desplazarse por el aire. El valor se utiliza para maniobras, esquivar y acciones de dificultad especial.",
    ranks: [
        { level: "Bajo", text: "Velocidad máxima de vuelo de 100 km/h." },
        { level: "Medio", text: "Velocidad máxima incrementada hasta Mach 0,5." },
        { level: "Elevado", text: "Velocidad máxima de Mach 1." },
        { level: "Alto", text: "Velocidad máxima de Mach 2." },
        { level: "Cósmico", text: "Vuelo espacial e interestelar en el vacío (si dispone de medios para sobrevivir al espacio), apoyándose en fuerzas gravitacionales estelares y atajos hiperespaciales." },
    ],
    important:
        "El modificador al daño al embestir en vuelo es Rango/2.",
    uncontrolled:
        "El vuelo se interrumpe en seco y el personaje queda en caída libre.",
    positiveExamples:
        "Puede embestir sin sufrir daño, sobrevive al vacío o a grandes alturas, puede usar Volar para nadar.",
    negativeExamples:
        "Solo puede volar hasta cierta altura, posee alas físicas, genera efectos visuales o sonoros evidentes al volar.",
};
