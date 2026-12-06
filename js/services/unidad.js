import { CLAVE_UNIDAD } from "../config.js";
import { guardar, leer } from "./storage.js";

export function leerUnidad() {
    const unidad = leer(CLAVE_UNIDAD, "celsius");
    return unidad === "fahrenheit" ? "fahrenheit" : "celsius";
}

export function guardarUnidad(unidad) {
    guardar(CLAVE_UNIDAD, unidad);
}
