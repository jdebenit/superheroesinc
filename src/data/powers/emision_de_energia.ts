import type { PowerDetail } from '../powers';

export const emision_de_energia: PowerDetail = {
    description:
        "Permite proyectar la energía del propio cuerpo en distintas formas (electricidad, energía mecánica, energía oscura, rayos de luz, etc.; consultar Tabla de Energías). El tipo de energía y el punto de emisión se definen al crear el PJ. Solo puede emitir a plena potencia una vez por asalto.",
    ranks: [
        { level: "Bajo", text: "Daño: 25 + 1d100 (errata oficial corregida en FAQ; el manual indicaba 75 + 5d10)." },
        { level: "Medio", text: "Daño: 50 + 1d100." },
        { level: "Elevado", text: "Daño: 75 + 1d100." },
        { level: "Alto", text: "Daño: 100 + 1d100." },
        { level: "Cósmico", text: "Daño: 150 + 1d100." },
    ],
    uncontrolled:
        "La energía liberada estalla en el propio cuerpo del personaje, sufriendo el daño que pretendía causar con su ataque.",
    positiveExamples:
        "Puede emitir energía mágica, atacar dos veces por asalto reduciendo el daño a la mitad, desviar la energía tras emitirla, etc.",
    negativeExamples:
        "La activación tarda un asalto completo, no puede proyectar (solo cargar objetos), solo emite a través de un metal específico, etc.",
};
