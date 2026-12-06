import { MIN_CARACTERES } from "../config.js";

export function validarCiudad(texto) {
    if (texto.trim().length < MIN_CARACTERES) {
        return `Escribe al menos ${MIN_CARACTERES} caracteres.`;
    }
    return "";
}
