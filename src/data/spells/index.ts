import { abrir_portales } from './abrir_portales';
import { crear_ilusiones } from './crear_ilusiones';
import { curacion } from './curacion';
import { escudos_misticos } from './escudos_misticos';
import { percepcion_magica } from './percepcion_magica';
import { proyeccion_de_energia_magica } from './proyeccion_de_energia_magica';
import type { SpellDetail } from '../spells';

export type { SpellDetail };

export const SPELLS_DETAILS: Record<string, SpellDetail> = {
    abrir_portales,
    crear_ilusiones,
    curacion,
    escudos_misticos,
    percepcion_magica,
    proyeccion_de_energia_magica,
};
