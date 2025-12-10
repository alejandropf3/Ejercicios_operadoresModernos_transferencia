// Modulo 5: Sistema de Configuracion Combinada
// Mezcla diferentes ajustes para generar una configuracion unificada

import promptSync from "prompt-sync";
import { configFinal } from "../modulos/ejercicio5.js";

const lector = promptSync({ sigint: true });

console.log("--- Ejercicio 5: Configuracion Avanzada ---\n");

// Capturar ajustes base
console.log("Ingrese la configuracion base:");
const modoOperacion = lector("Modo (ej: produccion): ");
const nivelBase = parseInt(lector("Nivel: "));

// Capturar ajustes adicionales
console.log("\nIngrese la configuracion extra:");
const nivelExtra = parseInt(lector("Nivel: "));
const estiloVisual = lector("Tema (ej: oscuro): ");

// Construir objetos de ajustes
const ajustesBase = { modo: modoOperacion, nivel: nivelBase };
const ajustesExtra = { nivel: nivelExtra, tema: estiloVisual };

console.log("\nFusionando configuraciones...");

// Combinar ajustes con rest parameters
const ajustesFinal = configFinal(ajustesBase, ajustesExtra);

// Imprimir configuracion resultante
console.log("\nConfiguracion final:");
console.log(ajustesFinal);
