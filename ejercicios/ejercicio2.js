// Modulo 2: Combinacion de Catalogos de Cursos
// Une dos listas de cursos y las ordena segun su costo

import promptSync from "prompt-sync";
import { fusionarCatalogos } from "../modulos/ejercicio2.js";

const lector = promptSync({ sigint: true });

console.log("--- Ejercicio 2: Fusion de Catalogos ---\n");

// Capturar datos del primer catalogo
console.log("Ingrese los datos del Catalogo A:");
const tituloCurso1A = lector("Nombre del curso 1: ");
const costoCurso1A = parseFloat(lector("Precio del curso 1: "));
const tituloCurso2A = lector("Nombre del curso 2: ");
const costoCurso2A = parseFloat(lector("Precio del curso 2: "));

// Capturar datos del segundo catalogo
console.log("\nIngrese los datos del Catalogo B:");
const tituloCurso1B = lector("Nombre del curso 1: ");
const costoCurso1B = parseFloat(lector("Precio del curso 1: "));

// Construir los arreglos de catalogo
const listaCatalogoA = [
  { id: 1, nombre: tituloCurso1A, precio: costoCurso1A },
  { id: 2, nombre: tituloCurso2A, precio: costoCurso2A },
];

const listaCatalogoB = [{ id: 3, nombre: tituloCurso1B, precio: costoCurso1B }];

console.log("\nProcesando...");

// Combinar y organizar catalogos
const catalogoUnificado = fusionarCatalogos(listaCatalogoA, listaCatalogoB);

// Imprimir catalogo resultante
console.log("\nCatalogo fusionado y ordenado:");
console.log(catalogoUnificado);
