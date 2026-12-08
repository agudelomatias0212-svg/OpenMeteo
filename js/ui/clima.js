import { obtenerDescripcion, formatearUbicacion, formatearHora } from "../utils/clima.js";

export function mostrarClima(contenedor, ciudad, datos) {
    const actual = datos.current;
    const simbolo = datos.current_units.temperature_2m;

    contenedor.innerHTML = `
        <h2 class="ciudad">${ciudad.name}</h2>
        <p class="texto-suave">${formatearUbicacion(ciudad)}</p>
        <p class="temperatura">${actual.temperature_2m} ${simbolo}</p>
        <p>${obtenerDescripcion(actual.weather_code)}</p>
        <p class="dato"><strong>Viento:</strong> ${actual.wind_speed_10m} km/h</p>
        <p class="dato"><strong>Hora de la medición:</strong> ${formatearHora(actual.time)}</p>
    `;
}

export function mostrarOpciones(contenedor, ciudades) {
    const opciones = ciudades.map((ciudad, indice) => `
        <li>
            <button type="button" class="opcion" data-indice="${indice}">
                <strong>${ciudad.name}</strong>
                <span>${formatearUbicacion(ciudad)}</span>
            </button>
        </li>
    `).join("");

    contenedor.innerHTML = `
        <h2>Selecciona la ciudad</h2>
        <ul class="lista-opciones">${opciones}</ul>
    `;
}
