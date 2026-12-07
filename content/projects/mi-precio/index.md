---
title: 'Mi Precio - Comparador de Precios de Supermercado'
date: '2026-11-01'
location: 'Argentina'
coordinates: [-34.6037, -58.3816]
description: 'Comparador de precios de supermercados y mayoristas de toda la Argentina: precio por cadena y por sucursal, historia del precio, canastas con el total por cadena, escaneo de códigos de barras, alertas de precio y API pública.'
type: 'saas'
tags: ['comparador de precios', 'supermercados', 'mapas', 'escáner de códigos', 'api rest', 'sveltekit', 'postgresql']
authors:
  - name: 'MisTec'
    role: 'Producto y desarrollo full stack'
status: 'en desarrollo'
featured: false
---

## Descripción

Mi Precio responde una pregunta simple: dónde está más barato antes de ir al súper. Junta los precios de supermercados y mayoristas sucursal por sucursal y en todo el país. Buscás un producto y ves cuánto cuesta en cada cadena y en cada sucursal cercana.

Los precios se actualizan solos todos los días.

## Funcionalidades

### Búsqueda y Ficha de Producto

- Búsqueda por nombre o por código de barras (EAN), también escaneando con la cámara del teléfono
- Precio por cadena y por sucursal, con las sucursales más baratas de tu zona ("cerca mío" o por provincia y localidad)
- Precios minoristas y mayoristas por separado
- Evolución del precio en el tiempo

### Canastas

- Listas de lo que comprás siempre, con el total en cada cadena de la más barata a la más cara
- Reparto de la compra entre varios súpers, con cuánto ahorrás frente a comprar todo en uno

### Sucursales y Referencias

- Directorio de sucursales con mapa y buscador de productos en cada una
- Frutas y verduras con un precio promedio de referencia mensual

### Alertas

- Seguimiento de productos con precio objetivo
- Resumen diario de alertas después de cada carga de precios, con campanita y preferencias de aviso

### API Pública

- API REST v1 con claves personales y documentación OpenAPI
- Productos, precios, sucursales, canastas y alertas, con límite de llamadas por clave

### Carga de Datos

- Carga diaria automática de precios y carga a mano por línea de comandos
- Nombres de producto normalizados con IA, con reglas de validación
- Panel de administración de cargas, cadenas y nombres de productos

## Stack Técnico

- **SvelteKit** sobre **Bun**, construido sobre el template interno de MisTec (autenticación, permisos, administración y trabajos en segundo plano)
- **PostgreSQL** + **MikroORM** en un monorepo de capas (dominio, infraestructura y aplicación)
- **Leaflet** para mapas, **Chart.js** para la historia de precios y **zxing-wasm** para escanear códigos de barras
- PWA instalable en el teléfono
- Despliegue con **Docker**

## Diferenciales

- Precios de cada sucursal, no un promedio de la cadena
- Cobertura nacional con precios actualizados todos los días
- Canastas que dicen dónde conviene comprar cada cosa
- API abierta para que otros servicios usen los mismos datos
