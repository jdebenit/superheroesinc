import type { SpellDetail } from '../spells';

export const proyeccion_de_energia_magica: SpellDetail = {
    description:
        "Permite disparar rayos de energía mágica con un alcance igual a Rango × 10 metros. El daño infligido escala según el rango del hechizo.",
    ranks: [
        "Daño: 25 + 3d10.",
        "Daño: 30 + 4d10.",
        "Daño: 40 + 4d10.",
        "Daño: 40 + 5d10.",
        "Daño: 50 + 5d10.",
        "Daño: 60 + 5d10.",
        "Daño: 70 + 5d10.",
        "Daño: 50 + 1d100.",
        "Daño: 75 + 1d100.",
        "Daño: 100 + 1d100.",
    ],
    mastery:
        "Inflige 125 + 1d100 puntos de daño y el mago puede decidir que cuente como energía cósmica en vez de mágica para sortear absorciones o invulnerabilidades.",
};
