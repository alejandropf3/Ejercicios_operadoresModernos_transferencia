// Modulo Principal de la Aplicacion
// Interfaz de menu para seleccionar ejercicios de desestructuracion

import promptSync from "prompt-sync";

// Configurar prompt para leer datos del usuario
const lector = promptSync({ sigint: true });

// Limpiar pantalla e imprimir bienvenida
console.clear();
console.log("\nPlataforma de Ejercicios de Destructuracion\n");

// Ciclo principal del sistema
while (true) {
  // Desplegar opciones disponibles
  console.log("\n=================================");
  console.log("EJERCICIOS DE DESTRUCTURACION");
  console.log("=================================\n");
  console.log("1 - Registro Academico");
  console.log("2 - Fusion de Catalogos");
  console.log("3 - Procesamiento de Compras");
  console.log("4 - Estadisticas Deportivas");
  console.log("5 - Configuracion Avanzada");
  console.log("0 - Salir\n");

  // Leer seleccion del usuario
  const seleccion = lector("Ingrese el numero del ejercicio: ");

  // Comprobar si se interrumpio el proceso
  if (seleccion === null) {
    console.log("\nEjecucion cancelada.\n");
    break;
  }

  // Cargar el modulo del ejercicio elegido
  if (seleccion === "1") {
    import("./ejercicios/ejercicio1.js");
  } else if (seleccion === "2") {
    import("./ejercicios/ejercicio2.js");
  } else if (seleccion === "3") {
    import("./ejercicios/ejercicio3.js");
  } else if (seleccion === "4") {
    import("./ejercicios/ejercicio4.js");
  } else if (seleccion === "5") {
    import("./ejercicios/ejercicio5.js");
  } else if (seleccion === "0") {
    console.log("\nHasta pronto.\n");
    break;
  } else {
    console.log("\nSeleccion no valida.\n");
  }

  // Esperar antes de regresar al menu
  if (seleccion !== "0") {
    lector("\nPresione ENTER para continuar...");
    console.clear();
  }
}
