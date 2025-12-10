// Metodo: configFinal
// Combina multiples objetos de ajustes en uno solo
// Devuelve objeto unificado con indicador de estado

export function configFinal(...ajustes) {
  try {
    // Verificar que exista al menos un ajuste
    if (ajustes.length === 0) {
      throw new Error("Debe proporcionar al menos una configuracion");
    }

    // Verificar que todos los argumentos sean objetos
    for (let idx = 0; idx < ajustes.length; idx++) {
      if (typeof ajustes[idx] !== "object" || Array.isArray(ajustes[idx])) {
        throw new Error("Todos los parametros deben ser objetos");
      }
    }

    // Inicializar objeto para el resultado
    const ajusteUnificado = {};

    // Combinar todos los ajustes
    // Propiedades posteriores sobrescriben las anteriores
    for (let idx = 0; idx < ajustes.length; idx++) {
      const ajusteActual = ajustes[idx];
      for (let propiedad in ajusteActual) {
        ajusteUnificado[propiedad] = ajusteActual[propiedad];
      }
    }

    // Agregar indicador de proceso exitoso
    ajusteUnificado.validacion = true;
    return ajusteUnificado;
  } catch (fallo) {
    console.error("Error:", fallo.message);
    // Devolver objeto con indicador de fallo
    return { validacion: false, error: fallo.message };
  }
}
