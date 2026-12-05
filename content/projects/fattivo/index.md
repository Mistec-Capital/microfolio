---
title: 'Fattivo - Gestión para Servicios de Campo'
date: '2026-09-01'
location: 'Roma, Italia'
coordinates: [41.9028, 12.4964]
description: 'SaaS multi-tenant para negocios de servicios de campo (plomería, electricidad, climatización y otros rubros) que cubre el ciclo cliente → presupuesto → trabajo → factura → cobro, con web para la oficina, app Android para el técnico, asistente IA y un buscador público donde los vecinos piden servicios.'
type: 'saas'
tags: ['saas', 'servicios de campo', 'field service', 'mobile', 'expo', 'sveltekit', 'pagos online', 'whatsapp', 'ia', 'offline', 'marketplace', 'multi-tenant']
authors:
  - name: 'MisTec'
    role: 'Producto y desarrollo full stack'
status: 'activo'
featured: false
---

## Descripción

Fattivo es una plataforma de gestión para negocios de servicios de campo: plomeros, electricistas, técnicos de climatización y, con la adaptación por rubros, también otros oficios y servicios con turnos. Ordena el día del equipo de punta a punta: se presupuesta, se agenda, el técnico cierra el trabajo desde el teléfono y la factura sale con las mismas líneas y los mismos totales.

Son dos aplicaciones sobre un mismo backend: una web para quien coordina desde la oficina y una app móvil para quien trabaja en la calle. Las dos escriben sobre los mismos trabajos en el momento y comparten las reglas de negocio.

## Funcionalidades

### Ciclo Comercial

- Ficha de clientes con dirección, contacto, notas a tener en cuenta e historial de trabajos, presupuestos y facturas
- Presupuestos desde un catálogo de servicios con precio e impuestos, aprobables por el cliente desde un link público, sin crear cuenta
- Conversión automática de presupuesto aprobado en trabajo, y de trabajo completado en factura
- Facturas con vencimientos, pagos parciales, PDF y cobro por efectivo, transferencia o pago online
- Envío por WhatsApp y email con plantillas configurables

### Agenda y Trabajo en Campo

- Agenda semanal por técnico, vista del día y aviso de conflictos cuando dos trabajos se superponen
- Pantalla "Hoy" para el técnico: qué sigue, cómo llegar y a quién llamar
- Notas y fotos del trabajo, y cierre desde el teléfono
- Cola offline en la app para las acciones de campo, con reintentos idempotentes al recuperar la señal
- Roles de dueño, administrador, coordinador y técnico; el técnico ve solo sus trabajos asignados

### Asistente con IA

- Preguntas en lenguaje natural sobre el negocio, respondidas con los datos reales y los permisos de quien pregunta
- Propuesta de acciones (agendar, reprogramar, registrar un pago, cargar una nota) que se ejecutan recién después de confirmar
- Dictado por voz y lectura de respuestas, con modo manos libres en el teléfono
- Borradores de mensajes de seguimiento y pedidos de reseña, con revisión humana
- Activación opcional por organización y topes mensuales de uso

### Marketing y Marketplace

- Seguimiento de consultas, presupuestos sin respuesta y clientes para retener
- Perfil público del negocio con reseñas de 1 a 5 estrellas que solo nacen de trabajos terminados
- Buscador público por rubro y ubicación, sobre una base propia de localidades y barrios, con mapas
- Solicitudes de vecinos: el vecino publica lo que necesita, los negocios de la zona responden con mensajes y propuestas, y el elegido confirma el trabajo

### Operación

- Onboarding por rubro con servicios sugeridos y vocabulario propio de cada negocio (trabajo, turno, visita)
- Reportes con período elegible y comparación contra el período anterior
- Manual integrado, recorridos guiados y videos por pantalla
- Interfaz en español e inglés
- Panel de plataforma para administrar organizaciones

## Stack Técnico

- **Monorepo Bun** con arquitectura en capas: `domain`, `application`, `infrastructure` y `api-client`
- **SvelteKit** para la web y la API REST que consume el móvil
- **Expo / React Native** para la app de campo, distribuida como APK de Android
- **MikroORM + PostgreSQL (PostGIS)**, multi-tenant con filtro por organización
- **graphile-worker** para emails, notificaciones push, PDFs y tareas programadas
- **Pasarela de pagos** con webhooks verificados por firma
- **DeepSeek** para el asistente y los borradores de IA, del lado del servidor
- **Google Maps** en web y móvil
- Producción en VPS con **Docker Compose**, túnel de Cloudflare y backups diarios
- Tests unitarios y de integración con Bun, Jest en móvil y E2E con Playwright en mobile y desktop

## Diferenciales

- Del presupuesto al cobro sin volver a tipear: cada paso arrastra al siguiente
- La oficina y la calle mirando los mismos datos en el momento
- Pensado para el día a día del oficio: impuestos según la condición fiscal del negocio, pagos online y WhatsApp
- Asistente IA que consulta y propone, pero nunca escribe sin confirmación
- Marketplace de dos lados que conecta vecinos con negocios de la zona
