---
title: 'Notificadores Alem - Notificación de Deudas en Territorio'
date: '2026-10-01'
location: 'Leandro N. Alem, Misiones, Argentina'
coordinates: [-27.6011, -55.3226]
description: 'Sistema para que el municipio de Leandro N. Alem notifique a titulares con deuda: la oficina arma y asigna rutas por calle, y los notificadores recorren su zona con una app Android que funciona sin internet.'
type: 'gobierno-digital'
tags: ['gobierno', 'municipio', 'android', 'offline-first', 'ruteo', 'openstreetmap', 'geocodificación', 'python', 'leaflet']
authors:
  - name: 'MisTec'
    role: 'Desarrollo y despliegue'
status: 'activo'
featured: false
---

## Descripción

Notificadores Alem es un sistema para organizar la notificación en domicilio de titulares con deuda en el municipio de Leandro N. Alem. Reemplaza las planillas en papel por un circuito completo: la oficina carga la lista, arma las rutas y sigue el avance en vivo, y cada notificador lleva su recorrido en el celular, aun en zonas sin señal.

El sistema tiene tres partes: una página web de oficina, una app de campo para Android y un servidor que guarda la lista, las rutas y el registro de visitas.

## Funcionalidades

### Oficina

- Carga de la lista de titulares desde CSV, conservando lo ya registrado
- Armado automático de rutas según cantidad de notificadores, distancia máxima y filtros, con recorridos calculados sobre la red de calles
- Asignación de cada ruta a un notificador y publicación a los celulares
- Hoja de ruta imprimible con domicilios, kilómetros y tiempo estimado
- Avance en vivo por notificador y exportación del registro de visitas
- Alta de notificadores y generación de sus códigos de acceso

### App de Campo

- Descarga de la ruta y el mapa al ingresar con un código de 4 letras
- Funciona sin internet: mapa de calles del municipio incluido y mosaicos guardados
- Próxima visita y botón "Cómo llegar" que abre la navegación de Google Maps
- Registro de cada visita como notificado o no notificado, con motivo
- Corrección de datos del titular y de la ubicación real con el GPS
- Si no tiene ruta asignada, el notificador arma la suya desde su posición, sin repetir domicilios notificados ni asignados a otros
- Sincronización automática al recuperar señal, con indicador de cambios pendientes

## Detalles Técnicos

- **Geocodificación propia** de las direcciones contra datos de OpenStreetMap del municipio, sin servicios pagos
- **Ruteo por calles** con Dijkstra sobre la red vial y optimización de recorridos (2-opt)
- **Servidor en Python** solo con la biblioteca estándar y SQLite, con historial completo de cambios para auditoría
- **App Android** liviana con WebView sobre la misma interfaz web, instalable desde un link de descarga
- Mapas con **Leaflet**
- Despliegue con Docker detrás de un túnel de Cloudflare, sin puertos expuestos, con acceso restringido a Argentina y bloqueo de intentos de acceso fallidos

## Beneficios

- Rutas equilibradas y cortas en lugar de repartos manuales
- Trabajo en la calle sin depender de la conectividad
- Seguimiento del avance en tiempo real desde la oficina
- Registro trazable de cada visita y de cada corrección de datos
- Direcciones y ubicaciones que mejoran con cada recorrido
