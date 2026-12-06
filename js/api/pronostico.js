import { URL_CLIMA, HORAS_LLUVIA } from "../config.js";

export async function obtenerClima(latitud, longitud, unidad) {
    // timezone=auto hace que las horas lleguen en la hora local de la ciudad
    const url = `${URL_CLIMA}?latitude=${latitud}&longitude=${longitud}`
        + "&current=temperature_2m,wind_speed_10m,weather_code"
        + `&hourly=precipitation_probability&forecast_hours=${HORAS_LLUVIA}`
        + `&temperature_unit=${unidad}&timezone=auto`;

    const respuesta = await fetch(url);
    if (!respuesta.ok) {
        throw new Error(`Error ${respuesta.status} al consultar el clima`);
    }

    const datos = await respuesta.json();
    return datos;
}
