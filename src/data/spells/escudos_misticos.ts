import type { SpellDetail } from '../spells';

export const escudos_misticos: SpellDetail = {
    description:
        "Crea una barrera sólida de Energía Mágica de forma variable cuya resistencia depende del rango. Al superarse su aguante desaparece y el daño sobrante impacta al mago. Bloquea el paso de seres vivos intangibles (por su esencia espiritual), aunque entidades sin espíritu como androides intangibles pueden atravesarlo.",
    ranks: [
        "Resistencia: 25 + 3d10.",
        "Resistencia: 30 + 4d10.",
        "Resistencia: 40 + 4d10.",
        "Resistencia: 40 + 5d10.",
        "Resistencia: 50 + 5d10.",
        "Resistencia: 60 + 5d10.",
        "Resistencia: 70 + 5d10.",
        "Resistencia: 50 + 1d100.",
        "Resistencia: 75 + 1d100.",
        "Resistencia: 100 + 1d100.",
    ],
    mastery:
        "Aguanta hasta 125 + 1D100 puntos de daño; si el escudo se rompe, el mago no sufre el daño sobrante.",
};
