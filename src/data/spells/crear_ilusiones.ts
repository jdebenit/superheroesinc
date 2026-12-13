import type { SpellDetail } from '../spells';

export const crear_ilusiones: SpellDetail = {
    description:
        "Permite generar distorsiones ilusorias que quienes las presencian perciben como reales, incluso aunque sospechen o sepan que son falsas. Por lo general son intangibles y se disipan al ser atravesadas, aunque pueden ocultarse sobre objetos sólidos o superarse con un crítico de INT.",
    ranks: [
        "Ilusión pequeña (menos de 50 cm) con duración breve de 15 minutos.",
        "Ilusión estática de mayor complejidad y hasta 2 metros de tamaño, con duración de 30 minutos.",
        "Ilusión con movimiento y voz, activa durante 2 horas.",
        "Ilusiones muy complejas (como alterar el aspecto de todos los objetos de una estancia), activas durante al menos 24 horas.",
        "Ilusiones de escala colosal (como transformar el aspecto de un edificio entero) mantenidas de forma indefinida.",
    ],
    mastery:
        "Permite proyectar ilusiones en cualquier punto de la Esfera actual; las ilusiones de seres vivos pueden hablar, moverse y comportarse con naturalidad.",
};
