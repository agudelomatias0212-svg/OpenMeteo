import { LIMITE_PARAGUAS } from "../config.js";
import { formatearHora } from "../utils/clima.js";
import { necesitaParaguas } from "../services/lluvia.js";

export function mostrarLluvia(contenedor, datos) {
    const horas = datos.hourly.time;
    const probabilidades = datos.hourly.precipitation_probability;

    const filas = horas.map((hora, indice) => `
        <li>
            <span>${formatearHora(hora)}</span>
            <strong>${probabilidades[indice]} %</strong>
        </li>
    `).join("");

    const recomendacion = necesitaParaguas(probabilidades)
        ? `☂️ Lleva paraguas: en alguna hora la probabilidad de lluvia supera el ${LIMITE_PARAGUAS} %.`
        : "No necesitas paraguas en las próximas horas.";

    contenedor.innerHTML = `
        <ul class="lista-lluvia">${filas}</ul>
        <p class="recomendacion">${recomendacion}</p>
    `;
}
