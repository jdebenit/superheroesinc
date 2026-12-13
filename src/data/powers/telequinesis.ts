import type { PowerDetail } from '../powers';

export const telequinesis: PowerDetail = {
    description:
        "Permite mover objetos mentalmente manipulando la fuerza de la gravedad. El peso manipulable depende del rango.",
    ranks: [
        { level: "Bajo", text: "Levanta su Rango en kilogramos hasta una distancia y altura máxima igual a su Rango en metros sin penalizadores. 1 acción telequinética por asalto." },
        { level: "Medio", text: "Obtiene el poder Campo de fuerza (telequinético) a un rango inferior y mueve hasta 10 × Rango en kilogramos." },
        { level: "Elevado", text: "Puede simultanearse con una acción física, suma una décima parte del Rango a la Parada física de forma instintiva y mueve hasta 20 × Rango en kilogramos." },
        { level: "Alto", text: "Obtiene el poder Volar a un rango inferior, mueve hasta 40 × Rango en kilogramos y dispone de 2 acciones telequinéticas por asalto (independientes de las de Agilidad)." },
        { level: "Cósmico", text: "Mueve hasta 100 × Rango en kilogramos y dispone de 3 acciones telequinéticas por asalto (independientes de las de Agilidad)." },
    ],
    uncontrolled:
        "Los objetos se desplazan de forma errática golpeando todo a su paso.",
    positiveExamples:
        "Mueve el doble de peso, sus campos de fuerza tienen el mismo rango que su telequinesis.",
    negativeExamples:
        "No puede volar, su poder no aporta bonificador a la parada.",
};
