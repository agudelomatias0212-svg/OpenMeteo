export function guardar(clave, datos) {
    localStorage.setItem(clave, JSON.stringify(datos));
}

export function leer(clave, valorPorDefecto) {
    const texto = localStorage.getItem(clave);
    if (texto === null) {
        return valorPorDefecto;
    }

    try {
        return JSON.parse(texto);
    } catch (error) {
        console.error(`El valor guardado en "${clave}" está dañado`);
        return valorPorDefecto;
    }
}
