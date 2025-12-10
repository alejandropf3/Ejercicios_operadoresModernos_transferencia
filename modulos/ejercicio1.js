// Metodo: crearEstudiante
// Recibe identificacion y conjunto variable de calificaciones
// Devuelve objeto con identificacion, primera calificacion, media del resto y cantidad total

export function crearEstudiante(identificacion, ...calificaciones) {
  try {
    // Verificar que la identificacion no este vacia
    if (!identificacion) {
      throw new Error("El nombre es obligatorio");
    }

    // Verificar que existan calificaciones
    if (calificaciones.length === 0) {
      throw new Error("Debe proporcionar al menos una nota");
    }

    // Verificar que todas las calificaciones sean numericas
    for (let idx = 0; idx < calificaciones.length; idx++) {
      if (typeof calificaciones[idx] !== "number") {
        throw new Error("Todas las notas deben ser numeros");
      }
    }

    // Desestructurar: separar primera calificacion de las demas
    const [calificacionInicial, ...calificacionesRestantes] = calificaciones;

    // Obtener promedio de calificaciones restantes
    let mediaRestantes = 0;
    if (calificacionesRestantes.length > 0) {
      let acumulado = 0;
      for (let idx = 0; idx < calificacionesRestantes.length; idx++) {
        acumulado = acumulado + calificacionesRestantes[idx];
      }
      mediaRestantes = acumulado / calificacionesRestantes.length;
    }

    // Devolver ficha del estudiante
    return {
      nombre: identificacion,
      primeraNota: calificacionInicial,
      promedioResto: mediaRestantes,
      totalNotas: calificaciones.length,
    };
  } catch (fallo) {
    console.error("Error:", fallo.message);
    return null;
  }
}
