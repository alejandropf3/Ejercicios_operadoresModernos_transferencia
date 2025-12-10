// Modulo 1: Gestion de Registro Estudiantil
// Captura informacion del alumno para generar su ficha academica

import promptSync from "prompt-sync";
import { crearEstudiante } from "../modulos/ejercicio1.js";

// Configurar lector de entrada
const lector = promptSync({ sigint: true });

console.log("--- Ejercicio 1: Sistema de Registro Academico ---\n");

// Pedir el nombre del alumno
const nombreAlumno = lector("Ingrese el nombre del estudiante: ");

// Pedir calificaciones separadas por comas
const entradaCalificaciones = lector(
  "Ingrese las notas separadas por comas (ej: 85,90,78): "
);

// Transformar texto a arreglo numerico
const calificaciones = entradaCalificaciones.split(",").map((cal) => parseFloat(cal.trim()));

console.log("\nProcesando...");

// Invocar funcion con operador spread para las calificaciones
const alumno = crearEstudiante(nombreAlumno, ...calificaciones);

// Imprimir resultado final
console.log("\nResultado:");
console.log(alumno);
