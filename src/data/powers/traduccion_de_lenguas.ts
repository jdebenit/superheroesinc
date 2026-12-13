import type { PowerDetail } from '../powers';

export const traduccion_de_lenguas: PowerDetail = {
    description:
        "Permite hablar y comprender otras lenguas sin contacto físico. Se activa instantáneamente y puede simultanearse con acciones físicas.",
    ranks: [
        { level: "Bajo", text: "Puede hablar cualquier lengua que esté pronunciando otra persona a una distancia máxima de su Rango en metros." },
        { level: "Medio", text: "Puede leer y escribir cualquier escritura no cifrada (para escribirla debe haber escuchado antes el idioma)." },
        { level: "Elevado", text: "Comprende y codifica lenguajes informáticos, entiende escritos y conversaciones en clave, y elimina las limitaciones de distancia o escucha previa." },
        { level: "Alto", text: "Comprende lenguajes no verbales (símbolos, música, feromonas, comportamiento animal y lenguaje corporal). Con éxito leyendo a un oponente suma +20 a la parada durante todo el combate y distingue si alguien miente." },
        { level: "Cósmico", text: "Comprensión instintiva de los patrones expresivos del universo (+20 a iniciativa con éxito): predice clima, mareas, migraciones o sismos, diagnostica motores y dolencias, y lee la estructura social de cualquier grupo." },
    ],
    uncontrolled:
        "Malinterpreta el idioma o cifrado; en combate pierde la parada adicional, reduce su parada básica a la mitad frente a ese rival y sufre -20 a la iniciativa durante la escena.",
    positiveExamples:
        "Entiende a animales o plantas, usa inflexiones del lenguaje para ocultar sus propias mentiras.",
    negativeExamples:
        "No comprende máquinas, requiere concentración para utilizar el poder.",
};
