---
title: 'Invernadero Hidropónico - Juego de Gestión'
date: '2026-11-01'
location: 'Posadas, Misiones, Argentina'
coordinates: [-27.3671, -55.8961]
description: 'Juego de gestión de un invernadero hidropónico hecho en Godot 4: sembrás, controlás pH, EC y temperatura del agua, cuidás el cultivo de las plagas y del clima, vendés en el mercado y a clientes de la ciudad, contratás ayudantes y tratás de no quebrar. En español, inglés e italiano.'
type: 'juegos'
tags: ['videojuego', 'simulación', 'gestión', 'hidroponía', 'godot', 'gdscript', 'i18n']
authors:
  - name: 'MisTec'
    role: 'Diseño y desarrollo'
status: 'en desarrollo'
featured: false
---

## Descripción

Invernadero Hidropónico es un juego de gestión que pone al jugador a cargo de un invernadero hidropónico. Sembrás, controlás el pH, la conductividad (EC) y la temperatura del agua, cuidás el cultivo de las plagas y del clima, cosechás y vendés. Hay que pagar los gastos de cada semana y no quebrar: si abastecés el 80 % de la ciudad durante 91 días seguidos, ganás.

Nace del mismo conocimiento que **Ykarai IoT**, nuestra plataforma para invernaderos reales: los cultivos tienen sus tiempos reales y los rangos de pH, EC y temperatura son los de la hidroponía de verdad.

## Cómo se juega

### El Terreno

- Vista del terreno con zonas al aire libre, bajo techo e indoor, depósito y almácigo
- Sistemas hidropónicos de distintos tipos (NFT, raíz flotante, sustrato con goteo) y tamaños
- Tocás un sistema y aparece un globito para medir, corregir con un toque e inspeccionar
- El día se ve pasar: las plantas crecen y el sol cruza el terreno

### Clima y Cuidados

- Pronóstico por días, heladas, tormentas y cortes de luz
- Estación de clima por zona con historial, mejor pronóstico y aviso de hongos
- Control de clima bajo techo, paneles solares y baterías
- Plagas para inspeccionar y tratar

### Negocio

- Venta en el mercado central o a clientes de la ciudad con entregas semanales
- Ayudantes con sus propias horas y rutinas por sistema: medir y corregir, cosechar, volver a sembrar, inspeccionar y tratar
- Proyección de caja a 12 semanas y "Ver si conviene…", que simula una compra a un año
- Cursos y certificaciones con auditoría que abren líneas de la ciudad o hacen pagar más

## Stack Técnico

- **Godot 4** con **GDScript**
- Simulación separada de la interfaz, con tests automáticos (GdUnit4) y partidas largas jugadas por bots
- Traducciones con gettext: español, inglés e italiano, cambiables en partida

## Diferenciales

- Agronomía real: tiempos de cultivo y rangos de nutrientes de la hidroponía de verdad
- Gestión profunda sin planillas: todo se hace tocando el terreno
- Balance verificado con partidas simuladas por bots
