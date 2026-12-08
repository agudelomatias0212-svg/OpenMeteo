export function mostrarMensaje(elemento, texto) {
    elemento.textContent = texto;
    elemento.classList.remove("oculto");
}

export function ocultarMensaje(elemento) {
    elemento.classList.add("oculto");
}

export function mostrarTexto(contenedor, texto) {
    contenedor.innerHTML = `<p class="texto-suave">${texto}</p>`;
}

export function activarCarga(contenedor, boton) {
    mostrarTexto(contenedor, "Cargando información del clima...");
    boton.disabled = true;
    boton.textContent = "Buscando...";
}

export function desactivarCarga(boton) {
    boton.disabled = false;
    boton.textContent = "Buscar";
}

export function marcarUnidad(btnCelsius, btnFahrenheit, unidad) {
    btnCelsius.classList.toggle("activo", unidad === "celsius");
    btnFahrenheit.classList.toggle("activo", unidad === "fahrenheit");
}
