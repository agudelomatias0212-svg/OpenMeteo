export function mostrarHistorial(lista, historial) {
    if (historial.length === 0) {
        lista.innerHTML = `<li class="texto-suave">Aún no hay búsquedas.</li>`;
        return;
    }

    lista.innerHTML = historial.map((ciudad) => `
        <li data-id="${ciudad.id}">
            <button type="button" class="btn-ciudad">${ciudad.name}, ${ciudad.country}</button>
            <button type="button" class="btn-eliminar">Eliminar</button>
        </li>
    `).join("");
}
