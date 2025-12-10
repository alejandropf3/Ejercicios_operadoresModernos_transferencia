// Metodo: estadisticas
// Analiza rendimiento de un grupo deportivo
// Devuelve anotaciones del lider, anotaciones totales y cantidad de atletas

export function estadisticas(listaAtletas) {
  try {
    // Verificar que listaAtletas sea un arreglo con elementos
    if (!Array.isArray(listaAtletas) || listaAtletas.length === 0) {
      throw new Error("Debe proporcionar un arreglo de jugadores");
    }

    // Desestructurar: obtener primer atleta
    const [atletaLider] = listaAtletas;

    // Extraer anotaciones del lider
    const anotacionesLider = atletaLider.stats.puntos;

    // Sumar anotaciones totales del grupo
    let anotacionesTotales = 0;
    for (let idx = 0; idx < listaAtletas.length; idx++) {
      anotacionesTotales = anotacionesTotales + listaAtletas[idx].stats.puntos;
    }

    // Devolver metricas del grupo
    return {
      nombrePrimerJugador: atletaLider.nombre,
      puntosPrimerJugador: anotacionesLider,
      puntosTotalesEquipo: anotacionesTotales,
      totalJugadores: listaAtletas.length,
    };
  } catch (fallo) {
    console.error("Error:", fallo.message);
    return null;
  }
}
