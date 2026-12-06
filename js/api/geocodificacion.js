import { URL_GEOCODIFICACION } from "../config.js";

export async function buscarCiudades(nombre) {
    const url = `${URL_GEOCODIFICACION}?name=${nombre}&count=5&language=es`;

    const respuesta = await fetch(url);
    if (!respuesta.ok) {
        throw new Error(`Error ${respuesta.status} al buscar la ciudad`);
    }

    const datos = await respuesta.json();
    // Cuando no hay coincidencias la API no envía la propiedad "results"
    return datos.results ?? [];
}
