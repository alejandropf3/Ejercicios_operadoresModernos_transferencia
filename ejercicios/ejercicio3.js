// Modulo 3: Gestion de Ordenes de Compra
// Registra datos del comprador y articulos para generar un resumen

import promptSync from "prompt-sync";
import { procesarCompra } from "../modulos/ejercicio3.js";

const lector = promptSync({ sigint: true });

console.log("--- Ejercicio 3: Procesamiento de Compras ---\n");

// Capturar informacion del comprador
console.log("Ingrese los datos del cliente:");
const nombreComprador = lector("Nombre: ");
const emailComprador = lector("Correo: ");

// Armar objeto del comprador
const comprador = {
  nombre: nombreComprador,
  correo: emailComprador,
};

// Capturar informacion de articulos
console.log("\nIngrese los datos de los productos:");
const nombreArticulo1 = lector("Nombre del producto 1: ");
const costoArticulo1 = parseFloat(lector("Precio del producto 1: "));
const nombreArticulo2 = lector("Nombre del producto 2: ");
const costoArticulo2 = parseFloat(lector("Precio del producto 2: "));

// Construir arreglo de articulos
const listaArticulos = [
  { nombre: nombreArticulo1, precio: costoArticulo1 },
  { nombre: nombreArticulo2, precio: costoArticulo2 },
];

console.log("\nProcesando compra...");

// Generar resumen de la orden
const resumenOrden = procesarCompra(comprador, listaArticulos);

// Mostrar resumen generado
console.log("\nInforme de compra:");
console.log(resumenOrden);
