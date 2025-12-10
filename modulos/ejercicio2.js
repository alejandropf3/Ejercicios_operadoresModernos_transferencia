// Funcion: fusionarCatalogos
// Fusiona dos catalogos sin modificar los originales
// Retorna un nuevo catalogo ordenado por precio ascendente

export function fusionarCatalogos(listaCatalogoA, listaCatalogoB) {
  try {
    // Validar que el primer parametro sea un arreglo
    if (!Array.isArray(listaCatalogoA)) {
      throw new Error("El primer parametro debe ser un arreglo");
    }

    // Validar que el segundo parametro sea un arreglo
    if (!Array.isArray(listaCatalogoB)) {
      throw new Error("El segundo parametro debe ser un arreglo");
    }

    // Usar spread para fusionar los dos catalogos sin modificar los originales
    const catalogoFusionado = [...listaCatalogoA, ...listaCatalogoB];

    // Ordenar por precio de menor a mayor
    catalogoFusionado.sort(function (item1, item2) {
      return item1.precio - item2.precio;
    });

    return catalogoFusionado;
  } catch (error) {
    console.error("Error:", error.message);
    return null;
  }
}
