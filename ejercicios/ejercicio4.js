// Modulo 4: Analisis de Rendimiento Deportivo
// Recopila datos de atletas para calcular metricas del equipo

import promptSync from "prompt-sync";
import { estadisticas } from "../modulos/ejercicio4.js";

const lector = promptSync({ sigint: true });

console.log("--- Ejercicio 4: Estadisticas Deportivas ---\n");

console.log("Ingrese los datos de los jugadores:");

// Capturar datos del primer atleta
const nombreAtleta1 = lector("Nombre del jugador 1: ");
const anotacionesAtleta1 = parseInt(lector("Puntos del jugador 1: "));
const pasesAtleta1 = parseInt(lector("Asistencias del jugador 1: "));

// Capturar datos del segundo atleta
const nombreAtleta2 = lector("Nombre del jugador 2: ");
const anotacionesAtleta2 = parseInt(lector("Puntos del jugador 2: "));
const pasesAtleta2 = parseInt(lector("Asistencias del jugador 2: "));

// Construir arreglo con estadisticas de atletas
const listaAtletas = [
  {
    nombre: nombreAtleta1,
    stats: { puntos: anotacionesAtleta1, asistencias: pasesAtleta1 },
  },
  {
    nombre: nombreAtleta2,
    stats: { puntos: anotacionesAtleta2, asistencias: pasesAtleta2 },
  },
];

console.log("\nCalculando estadisticas...");

// Obtener metricas del equipo
const metricasEquipo = estadisticas(listaAtletas);

// Imprimir resultados
console.log("\nEstadisticas del equipo:");
console.log(metricasEquipo);
