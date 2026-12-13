import { blindaje_natural } from './blindaje_natural';
import { control_del_fuego } from './control_del_fuego';
import { emision_de_energia } from './emision_de_energia';
import { regeneracion_de_tejidos } from './regeneracion_de_tejidos';
import { superfuerza } from './superfuerza';
import { telepatia } from './telepatia';
import { telequinesis } from './telequinesis';
import { traduccion_de_lenguas } from './traduccion_de_lenguas';
import { volar } from './volar';
import type { PowerDetail } from '../powers';

export type { PowerDetail };

export const POWERS_DETAILS: Record<string, PowerDetail> = {
    blindaje_natural,
    control_del_fuego,
    emision_de_energia,
    regeneracion_de_tejidos,
    superfuerza,
    telepatia,
    telequinesis,
    traduccion_de_lenguas,
    volar,
};
