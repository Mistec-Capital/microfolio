---
title: 'Ykarai IoT - Gestión de Invernaderos Hidropónicos'
date: '2026-05-01'
location: 'Posadas, Misiones, Argentina'
coordinates: [-27.3671, -55.8961]
description: 'Ykarai IoT monitorea y automatiza invernaderos hidropónicos: estaciones ESP32 con sensores de EC y caudal, relés de luz y bomba con horario local, panel web con lecturas en vivo, alertas por etapa de cultivo, lotes y cosechas.'
type: 'iot'
tags: ['IoT', 'hidroponía', 'invernaderos', 'esp32', 'firmware', 'sensores', 'automatización', 'sveltekit', 'agricultura']
authors:
  - name: 'MisTec'
    role: 'Desarrollo y arquitectura'
status: 'activo'
featured: false
---

## Descripción

Ykarai IoT es una plataforma para monitorear y automatizar invernaderos hidropónicos. Une hardware propio en el invernadero (estaciones ESP32 con sensores y relés) con un panel web que muestra las lecturas en vivo, controla luz y riego, dispara alertas y registra cada lote de cultivo hasta la cosecha.

El equipo del invernadero sigue funcionando aunque se caiga la red: los horarios viven en el propio dispositivo y las lecturas se guardan para enviarse cuando vuelve la conexión.

## Hardware y Firmware

Cada estación es un **ESP32** con firmware propio:

- **Relés de luz y bomba** (estado sólido) con arranque seguro: ningún relé se enciende durante el booteo
- **Sensor de conductividad (EC)** por lazo 4-20 mA, con detección de sensor desconectado
- **Caudalímetro YF-S201** opcional para medir el caudal de agua en L/min
- **Hora local** por NTP, con reloj DS3231 opcional como respaldo
- Tres modos por canal: **horario** por franjas o ciclos (ej. 15 min encendido / 30 apagado), **manual** desde la app y **emergencia** si el equipo no tiene hora válida
- Horarios guardados en la memoria flash: siguen corriendo sin conexión
- Buffer de lecturas y eventos para cortes de red, con reenvío sin duplicados al reconectar
- Watchdog, reconexión WiFi automática y TLS con validación de certificados

## Protocolo

El dispositivo habla con el servidor por **HTTPS** y se autentica con un token propio:

- **Sync cada 5 segundos**: reporta el estado de los relés y recibe órdenes y horarios nuevos. Las órdenes se identifican para no ejecutarse dos veces
- **Ingesta de lecturas** en lotes cada 60 segundos
- La EC se envía como voltaje crudo y el servidor la convierte con la calibración del canal, editable desde el panel sin volver a flashear el equipo

## Panel Web

- **Dashboard** del invernadero con alertas abiertas y resumen de cosechas
- **Estructura física**: invernaderos, zonas y líneas de cultivo (NFT, goteo, flujo y reflujo)
- **Estaciones**: gráficos de 24 h, 7 y 30 días, lecturas en vivo, canales de sensores, actuadores con control manual y editor de horarios
- **Catálogo de cultivos** con recetas por etapa y rangos objetivo por variable
- **Lotes de cultivo**: etapas fenológicas, registro de cosechas y totales
- **Alertas** de advertencia y críticas: durante un lote activo, los rangos de la etapa de la receta reemplazan los de la estación, y el límite crítico se mantiene como resguardo
- Alertas de salud del dispositivo: equipo sin responder, sensor de EC sin señal
- Notificaciones push y en la app
- Usuarios con 2FA, permisos y auditoría de acciones y errores

Además de EC y caudal, el modelo de datos ya contempla pH, temperatura de aire y solución, humedad, luz PAR, CO2, oxígeno disuelto, ORP y nivel de agua.

## Stack Técnico

- **Firmware**: ESP32 (Arduino core 3.x / ESP-IDF 5), FreeRTOS, ArduinoJson, RTClib; lógica de horarios con tests compartidos entre C++ y TypeScript
- **Aplicación**: SvelteKit + Svelte 5 sobre **Bun**, con lecturas en vivo por Server-Sent Events
- **MikroORM 7 + PostgreSQL**, con agregación horaria de lecturas
- **graphile-worker** para jobs, notificaciones y agregaciones
- **Despliegue** con Docker Compose en servidor propio, túnel seguro, backups de base de datos y CI

## Diferenciales

- Hardware, firmware y plataforma desarrollados de punta a punta
- Operación autónoma ante cortes de red, sin perder lecturas ni eventos
- Alertas que se ajustan a la etapa del cultivo
- Calibración de sensores desde el panel, sin tocar el equipo
- Trazabilidad completa de cada lote, desde la siembra hasta la cosecha
