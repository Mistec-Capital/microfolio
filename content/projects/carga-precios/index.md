---
title: 'Carga de Precios - Base de Precios de Supermercados'
date: '2026-12-01'
location: 'Argentina'
coordinates: [-34.6037, -58.3816]
description: 'Herramienta de datos que todos los días baja los precios de supermercados y mayoristas de todo el país y los normaliza en una base DuckDB: comercios, sucursales, productos por EAN y más de 15 millones de precios listos para analizar.'
type: 'datos'
tags: ['datos', 'precios', 'etl', 'duckdb', 'python', 'supermercados']
authors:
  - name: 'MisTec'
    role: 'Ingeniería de datos'
status: 'en desarrollo'
featured: false
---

## Descripción

Carga de Precios es la herramienta de datos detrás de **Mi Precio**. Todos los días baja los precios de supermercados y mayoristas de todo el país, los limpia y los deja en una base lista para consultar.

## Funcionalidades

### Descarga

- Baja el paquete de precios del día, o el de cualquier día de la semana
- Descarga segura en partes: un archivo a medio bajar nunca pisa al anterior

### Carga y Normalización

- Carga comercios, banderas, sucursales, productos y precios de cada comercio
- Tolera las diferencias entre comercios: columnas con otros nombres, encabezados raros y archivos que no vienen en UTF-8
- Identifica cada producto por su EAN cuando el comercio lo informa, y si no, por su código interno
- Precio final con y sin IVA, precio por bulto para mayoristas y hasta dos promociones con su leyenda
- Registro de cada carga con las filas cargadas y descartadas

### Consulta

- Resumen de lo cargado: totales, días por comercio y precios por fecha
- Base DuckDB consultable con SQL para análisis y para alimentar Mi Precio

## En números

- 34 comercios y 2.777 sucursales en las 24 provincias
- Más de 95.000 productos
- Más de 15 millones de precios cargados

## Stack Técnico

- **Python** con línea de comandos propia (`bajar`, `cargar`, `resumen`)
- **DuckDB** para leer los archivos y guardar la base analítica en un solo archivo
- Sin dependencias pesadas: solo la biblioteca estándar y DuckDB

## Diferenciales

- Convierte datos desprolijos de decenas de comercios en una base limpia y consultable
- Rápido: millones de filas por día cargadas en un solo archivo, sin servidor de base de datos
- Es la base de datos de **Mi Precio**
