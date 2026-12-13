import type { PowerDetail } from '../powers';

export const regeneracion_de_tejidos: PowerDetail = {
    description:
        "Acelera de forma sobrehumana la curación del personaje. Funciona como mejora pasiva de la CON sin valor propio ni tiradas, salvo cuando los PV descienden por debajo del 10 % de lo normal.",
    ranks: [
        { level: "Bajo", text: "Recupera PV al doble de velocidad normal. No regenera miembros perdidos." },
        { level: "Medio", text: "No sufre desangramientos (las heridas cicatrizan en 1 asalto) y recupera el triple de PV." },
        { level: "Elevado", text: "Regenera miembros perdidos en 1d4 horas y recupera PV cinco veces más rápido." },
        { level: "Alto", text: "Regenera miembros en 1d4/2 horas, desarrolla inmunidad a agentes tóxicos tras sobrevivir a ellos (tirada de resistencia a gases y venenos) y recupera PV diez veces más rápido." },
        { level: "Cósmico", text: "Recupera PV cien veces más rápido y regenera miembros perdidos en 1d4 asaltos (funcionales desde el primero). Solo puede morir por crítico en la cabeza o dispersión de la mayor parte de sus moléculas." },
    ],
    positiveExamples:
        "Inmune a enfermedades comunes, no envejece, su sangre es curativa, etc.",
    negativeExamples:
        "No regenera miembros perdidos, carece del sentido del tacto o no percibe cuándo le tocan, etc.",
};
