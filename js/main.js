import { buscarCiudades } from "./api/geocodificacion.js";
import { obtenerClima } from "./api/pronostico.js";
import { leerHistorial, agregarAlHistorial, eliminarDelHistorial } from "./services/historial.js";
import { leerUnidad, guardarUnidad } from "./services/unidad.js";
import { validarCiudad } from "./utils/validaciones.js";
import { mostrarMensaje, ocultarMensaje, mostrarTexto, activarCarga, desactivarCarga, marcarUnidad } from "./ui/estado.js";
import { mostrarClima, mostrarOpciones } from "./ui/clima.js";
import { mostrarHistorial } from "./ui/historial.js";
import { mostrarLluvia } from "./ui/lluvia.js";

// ===== Elementos del DOM =====
const formBusqueda = document.querySelector("#form-busqueda");
const inputCiudad = document.querySelector("#input-ciudad");
const btnBuscar = document.querySelector("#btn-buscar");
const btnCelsius = document.querySelector("#btn-celsius");
const btnFahrenheit = document.querySelector("#btn-fahrenheit");
const mensaje = document.querySelector("#mensaje");
const contenido = document.querySelector("#contenido");
const listaHistorial = document.querySelector("#lista-historial");
const lluvia = document.querySelector("#lluvia");

// ===== Estado de la aplicación =====
let unidad = leerUnidad();
let historial = leerHistorial();
let resultados = [];
let ciudadActual = null;

// ===== Funciones principales =====
async function buscar(nombre) {
    ocultarMensaje(mensaje);

    const errorValidacion = validarCiudad(nombre);
    if (errorValidacion) {
        mostrarMensaje(mensaje, errorValidacion);
        return;
    }

    activarCarga(contenido, btnBuscar);
    try {
        resultados = await buscarCiudades(nombre.trim());

        if (resultados.length === 0) {
            mostrarTexto(contenido, "Busca una ciudad para ver su clima.");
            mostrarMensaje(mensaje, "No se encontró ninguna ciudad con ese nombre.");
        } else if (resultados.length === 1) {
            await consultarClima(resultados[0]);
        } else {
            mostrarOpciones(contenido, resultados);
        }
    } catch (error) {
        console.error(error);
        mostrarTexto(contenido, "Busca una ciudad para ver su clima.");
        mostrarMensaje(mensaje, "No fue posible buscar la ciudad. Intenta de nuevo.");
    } finally {
        desactivarCarga(btnBuscar);
    }
}

async function consultarClima(ciudad) {
    ocultarMensaje(mensaje);
    activarCarga(contenido, btnBuscar);

    try {
        const datos = await obtenerClima(ciudad.latitude, ciudad.longitude, unidad);

        ciudadActual = ciudad;
        mostrarClima(contenido, ciudad, datos);
        mostrarLluvia(lluvia, datos);

        historial = agregarAlHistorial(ciudad);
        mostrarHistorial(listaHistorial, historial);
    } catch (error) {
        console.error(error);
        mostrarTexto(contenido, "Busca una ciudad para ver su clima.");
        mostrarMensaje(mensaje, "No fue posible obtener el clima. Intenta de nuevo.");
    } finally {
        desactivarCarga(btnBuscar);
    }
}
