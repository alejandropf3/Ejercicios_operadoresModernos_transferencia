// Metodo: procesarCompra
// Gestiona una orden con datos del comprador y articulos
// Devuelve resumen con cantidad de articulos, costo total y primer articulo

export function procesarCompra(comprador, articulos) {
  try {
    // Verificar que el comprador tenga identificacion y email
    if (!comprador || !comprador.nombre || !comprador.correo) {
      throw new Error("El cliente debe tener nombre y correo");
    }

    // Verificar que articulos sea un arreglo con elementos
    if (!Array.isArray(articulos) || articulos.length === 0) {
      throw new Error("Debe proporcionar productos validos");
    }

    // Usar spread para clonar comprador sin alterar original
    const compradorCopia = { ...comprador };

    // Desestructurar: separar primer articulo del resto
    const [articuloInicial, ...articulosRestantes] = articulos;

    // Sumar costo total de todos los articulos
    let costoTotal = 0;
    for (let idx = 0; idx < articulos.length; idx++) {
      costoTotal = costoTotal + articulos[idx].precio;
    }

    // Devolver resumen de la orden
    return {
      cliente: compradorCopia,
      totalProductos: articulos.length,
      precioTotal: costoTotal,
      primerProducto: articuloInicial.nombre,
    };
  } catch (fallo) {
    console.error("Error:", fallo.message);
    return null;
  }
}
