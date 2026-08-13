---
title: "TP2 de Estructuras: listas y pilas desde cero"
description: "Implementación de listas enlazadas y pilas sin usar las colecciones del lenguaje, para entender el costo real de cada operación."
materia: estructuras
fecha: 2026-03-22
status: completado
repo: https://github.com/tu-usuario/tp2-estructuras
---

## Consigna

Implementar una lista simplemente enlazada y una pila desde cero, sin usar `List<T>` ni ninguna colección del framework.

## Lo que costó entender

No la implementación en sí, sino el análisis de complejidad honesto: insertar al principio de una lista enlazada es O(1), pero insertar al final sin mantener un puntero a la cola es O(n). Documenté cada operación con su costo real antes de escribir la memoria del TP.

## Conexión con POO

Reutilicé el criterio de interfaces del cuatrimestre anterior para definir un contrato `IColeccion<T>` común entre la lista y la pila, aunque sus operaciones válidas fueran distintas.
