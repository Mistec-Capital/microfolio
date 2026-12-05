---
title: 'MiTurno - Turnos y Reservas Online'
date: '2025-10-01'
location: 'Posadas, Misiones, Argentina'
coordinates: [-27.3671, -55.8961]
description: 'Sistema de turnos multi-negocio para canchas, servicios para mascotas y otros rubros: búsqueda de sucursales en mapa, reserva online en pasos, señas con MercadoPago, turnos recurrentes, torneos con fixture y panel de administración por negocio.'
type: 'saas'
tags: ['turnos', 'reservas', 'canchas', 'torneos', 'mercadopago', 'sveltekit', 'postgis', 'multi-negocio', 'saas']
authors:
  - name: 'MisTec'
    role: 'Desarrollo Full Stack'
status: 'en desarrollo'
---

## Descripción

MiTurno es una plataforma de turnos y reservas online para varios negocios a la vez: canchas deportivas, servicios para mascotas y cualquier rubro que trabaje con agenda. Cada negocio tiene sus sucursales, recursos y servicios; el público encuentra la sucursal más cercana, elige horario y confirma el turno pagando una seña.

Sobre la base de reservas se sumó un módulo de **torneos** para clubes y organizadores, con inscripción, cobro y armado de fixture.

## Reserva Online

- **Búsqueda por cercanía y categoría**, con mapa de sucursales
- **Asistente de reserva en pasos**: servicio, recurso, fecha y horario, datos y pago
- Tablero de horarios por cancha para ver la disponibilidad de un vistazo
- **Seña con MercadoPago** (Checkout Pro), visible antes de confirmar
- Pantallas de confirmación o falla al volver del pago
- Las señas impagas vencen solas y liberan el horario

## Panel del Negocio

- Dashboard en vivo y calendario de turnos
- **Turnos recurrentes** (ej. cancha fija semanal), generados automáticamente
- Sucursales, grupos de recursos y procedimientos con duración y precio
- Equipo con roles e invitaciones por email
- Cambio rápido entre negocios para quien administra más de uno
- Vinculación de la cuenta de MercadoPago de cada negocio por OAuth
- Reportes, notificaciones y auditoría

## Torneos

- Alta de torneos de fútbol y pádel con deporte, modalidad y categoría
- Página pública del torneo y búsqueda de torneos en mapa
- Perfil de organizador y configuración de cobros
- Armado de zonas y fixture, con horarios y canchas asignados a mano o automáticamente
- Reglas de partido y formato de zonas configurables

## Stack Técnico

- **SvelteKit + Svelte 5** con remote functions, sobre **Bun**
- **MikroORM 7 + PostgreSQL/PostGIS**: búsqueda geográfica de sucursales y restricción en base de datos que impide turnos superpuestos
- **graphile-worker** para jobs: vencimiento de señas y generación de turnos recurrentes
- **MercadoPago** Checkout Pro + OAuth marketplace, con webhook firmado
- **Tailwind CSS 4 + daisyUI 5**
- Monorepo con paquetes de dominio, aplicación e infraestructura; despliegue con **Docker**

## Diferenciales

- Multi-negocio y multi-sucursal desde una sola plataforma
- Reserva pública con seña online, sin intervención del negocio
- Turnos superpuestos imposibles por diseño, garantizado en la base de datos
- Torneos integrados a la misma agenda de canchas
- Cobros directos a la cuenta de MercadoPago de cada negocio
