import { CLAVE_HISTORIAL, MAX_HISTORIAL } from "../config.js";
import { guardar, leer } from "./storage.js";

export function leerHistorial() {
    const historial = leer(CLAVE_HISTORIAL, []);

    // Si lo guardado no es un arreglo (dato dañado), se empieza con uno vacío
    if (!Array.isArray(historial)) {
        return [];
    }
    return historial;
}

export function agregarAlHistorial(ciudad) {
    const sinRepetir = leerHistorial().filter((item) => item.id !== ciudad.id);
    const nuevoHistorial = [ciudad, ...sinRepetir];

    if (nuevoHistorial.length > MAX_HISTORIAL) {
        nuevoHistorial.pop();
    }

    guardar(CLAVE_HISTORIAL, nuevoHistorial);
    return nuevoHistorial;
}

export function eliminarDelHistorial(id) {
    const nuevoHistorial = leerHistorial().filter((item) => item.id !== id);

    guardar(CLAVE_HISTORIAL, nuevoHistorial);
    return nuevoHistorial;
}
