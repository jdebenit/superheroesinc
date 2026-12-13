import type { SpellDetail } from '../spells';

export const curacion: SpellDetail = {
    description:
        "Permite regenerar puntos de vida mediante imposición de manos o gestos similares. Solo puede aplicarse una vez al día sobre la misma persona y la cantidad curada depende del rango.",
    ranks: [
        "Recupera 1D10 × 2 PV.",
        "Recupera 1D10 × 4 PV.",
        "Recupera 1D10 × 6 PV.",
        "Recupera 1D10 × 8 PV.",
        "Recupera 1D10 × 10 PV.",
    ],
};
