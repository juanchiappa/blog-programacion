---
title: "TP final de POO: sistema de reservas"
description: "Cómo apliqué herencia, polimorfismo e interfaces para modelar un sistema de reservas con distintos tipos de recursos reservables."
materia: poo
fecha: 2025-11-10
status: completado
repo: https://github.com/tu-usuario/tp-final-poo
---

## El problema

El TP pedía modelar un sistema de reservas genérico: podían reservarse aulas, laboratorios o equipamiento, cada uno con reglas propias de disponibilidad.

## Decisiones de diseño

Usé una clase abstracta `Recurso` con el contrato común (`estaDisponible`, `reservar`, `cancelar`) y clases concretas por tipo. Esto me permitió tratar cualquier recurso de forma uniforme desde el gestor de reservas, sin importar su tipo específico.

## Qué aprendí

La parte más útil no fue la herencia en sí, sino entender cuándo *no* usarla — terminé reemplazando una jerarquía por composición en el caso de las políticas de cancelación, porque no todos los recursos comparten la misma regla y forzarlo en la herencia generaba código frágil.
