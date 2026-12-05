---
title: 'Circola - Gestión para Asociaciones y Espacios Culturales'
date: '2026-10-01'
location: 'Roma, Italia'
coordinates: [41.9028, 12.4964]
description: 'SaaS multi-asociación para juntas directivas de asociaciones y pequeños espacios culturales: socios y carnés, cuotas, eventos, turnos de voluntarios, finanzas, documentos, tareas y convenios en un solo lugar, con portal del socio, app Android y una guía IA. En italiano, español e inglés.'
type: 'saas'
tags: ['saas', 'asociaciones', 'gestión de socios', 'cuotas', 'eventos', 'turnos', 'ia', 'multi-tenant', 'i18n', 'sveltekit', 'expo', 'pwa']
authors:
  - name: 'MisTec'
    role: 'Producto y desarrollo full stack'
status: 'activo'
featured: false
---

## Descripción

Circola es el escritorio compartido de la junta directiva de una asociación o un pequeño espacio cultural. Está pensado para circoli de origen italiano y asociaciones chicas que se administran con tiempo voluntario: quien pagó, quien tiene que renovar el carné, quien cubre el turno del sábado y cuánto costó un evento, en un solo lugar en vez de papeles y planillas.

Es multi-asociación: cualquier junta puede crear su asociación desde el registro público con verificación de correo, y quien integra varias juntas pasa de una a otra desde el mismo usuario. La interfaz funciona igual de bien en el teléfono que en la computadora, y está disponible en italiano, español e inglés.

## Funcionalidades

### Socios y Carnés

- Ficha de cada socio con datos de contacto, fecha de alta y notas
- Estado del carné a simple vista: activo, por vencer, vencido o pendiente de pago
- Período de membresía configurable, renovaciones e historial
- Avisos dentro de la app antes del vencimiento, con anticipación configurable
- Búsqueda, filtros y exportación a CSV

### Cuotas y Finanzas

- Registro de pagos en efectivo, transferencia o tarjeta/POS, cuotas impagas, pagos a verificar y exenciones con motivo
- Ingresos y gastos por categoría, vinculados a eventos, cuotas u otras actividades
- Resumen de saldo, libro de caja e informes exportables

### Actividades

- Eventos con lugar, fecha, cupo, responsables, lista de participantes y asistencia, con sus ingresos y gastos
- Turnos de voluntarios con cantidad de personas necesarias, asignación y vista de turnos sin cubrir
- Tareas con prioridad, responsable, vencimiento y recordatorios

### Administración

- Documentos (estatutos, actas, convenios, formularios) con categorías, etiquetas, vista previa y fechas de revisión o vencimiento
- Convenios y acuerdos con su seguimiento
- Notas compartidas de la junta
- Registro de actividad: quién cambió qué y cuándo
- Usuarios de la junta con invitaciones y revocación de acceso

### Portal del Socio y App Móvil

- Portal donde cada socio ve su carné, sus cuotas y sus datos, entrando con correo y código, sin contraseña
- Pedidos de corrección de datos que llegan como notificación a la junta
- App Android con notificaciones push

### Guía IA

- Asistente que explica la pantalla en la que está el usuario y resalta el botón correcto
- Solo explica, nunca modifica datos; se activa por asociación
- Preguntas por voz y respuestas leídas en voz alta
- Los datos sensibles (correos, teléfonos, IBAN, códigos fiscales) se reemplazan antes de enviar la consulta al modelo

### Plataforma

- Panel del operador para administrar asociaciones, usuarios, registro y seguridad
- Plan gratuito con límites de socios y almacenamiento por asociación
- Centro de ayuda con guías y videos cortos, y página de novedades por versión

## Stack Técnico

- **SvelteKit 2 + Svelte 5** sobre **Bun**, con daisyUI 5 y Tailwind 4
- **MikroORM + PostgreSQL**, multi-tenant por asociación
- **Paraglide** para i18n en italiano, español e inglés
- **Expo / React Native** para la app Android, con API cliente tipada
- Trabajos en segundo plano para recordatorios y notificaciones
- **DeepSeek** para la guía IA
- PWA instalable, temas claro y oscuro
- Producción en VPS con **Docker Compose**, túnel de Cloudflare, migraciones automáticas y backups diarios

## Diferenciales

- Todo en un solo lugar y vinculado: un pago lleva al socio, y el socio a sus eventos y turnos
- Simple para un voluntario que entra una vez por semana, sin el peso de un ERP
- Multilingüe desde el diseño, para asociaciones de origen italiano
- Portal del socio sin contraseñas y app móvil para la junta
