import { LIMITE_PARAGUAS } from "../config.js";

export function necesitaParaguas(probabilidades) {
    return probabilidades.some((probabilidad) => probabilidad > LIMITE_PARAGUAS);
}
