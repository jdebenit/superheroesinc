import type { PowerDetail } from '../powers';

export const telepatia: PowerDetail = {
    description:
        "Permite la comunicación mental directa sin lenguaje, escritura ni signos, con independencia del idioma, la raza o el tiempo. Un telépata puede comunicarse con alguien que no lo sea o leer su mente sin ser detectado.",
    ranks: [
        { level: "Bajo", text: "Lectura mental a objetivos con Voluntad < 50 durante 2 asaltos, sin poder realizar ninguna otra acción física o mental mientras dura." },
        { level: "Medio", text: "Lectura mental hasta Voluntad < 70. Permite instalar barreras psíquicas propias (+50 DA mental y +30 a la parada mental)." },
        { level: "Elevado", text: "Conecta mentalmente hasta 4 individuos que pueden actuar con normalidad. Permite levantar barreras psíquicas en otros (+90 DA mental y +50 a la parada mental)." },
        { level: "Alto", text: "Simultanea actividad psiónica y física hasta 4 asaltos. Conecta hasta 4 individuos sin penalización (por encima de 4 no puede hacer otras acciones). Puede absorber idiomas con -20 %. Barreras: +120 DA mental y +70 parada mental." },
        { level: "Cósmico", text: "Mentira psíquica, borrado de memorias, bloqueos mentales, falsos recuerdos y conexión de hasta 10 individuos sin penalización. Absorbe idiomas y conocimientos. Barreras: +150 DA mental y +100 parada mental." },
    ],
    uncontrolled:
        "La lectura mental falla y el personaje pierde 1d10 de EQM.",
    positiveExamples:
        "Conecta al doble de individuos, localiza seres a larga distancia por sus ondas cerebrales, etc.",
    negativeExamples:
        "No puede bloquear daño psíquico, no puede simultanear acciones, etc.",
};
