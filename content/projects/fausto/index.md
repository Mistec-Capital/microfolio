---
title: 'Fausto - ERP con Copiloto IA para PyMEs'
date: '2026-05-01'
location: 'Posadas, Misiones, Argentina'
coordinates: [-27.3671, -55.8961]
description: 'ERP multi-empresa para PyMEs argentinas que reúne CRM, cuentas corrientes y cobranzas, ventas, stock, producción, contabilidad y facturación electrónica ARCA en una sola base, con un copiloto IA que consulta y opera sobre los datos del negocio pidiendo confirmación antes de cada acción.'
type: 'gestion-administrativa'
tags: ['erp', 'crm', 'ia', 'copiloto', 'mcp', 'afip', 'arca', 'facturación electrónica', 'mercadopago', 'sveltekit', 'saas', 'argentina', 'pymes']
authors:
  - name: 'MisTec'
    role: 'Producto y desarrollo full stack'
status: 'activo'
featured: false
---

## Descripción

Fausto es un ERP con copiloto de inteligencia artificial pensado para la realidad fiscal y operativa de la PyME argentina: comercios, distribuidoras, talleres y empresas de servicios. Junta en un solo sistema lo que normalmente vive repartido en tres o cuatro herramientas: facturación, cuentas corrientes, stock, compras, tesorería, contabilidad y sueldos.

El diferencial es el copiloto: en lugar de un chatbot agregado al costado, es un asistente que trabaja sobre los datos reales del negocio a través de herramientas MCP. Puede responder "¿quién me debe hace más de 30 días?" o preparar un link de pago para un cliente, y antes de mover un peso siempre pide confirmación.

Es multi-empresa: cada organización es un espacio separado, con alta pública y verificación de correo, ediciones que habilitan módulos según el plan y presets según el tipo de negocio.

## Módulos

### Clientes, Cobranzas y CRM

- Cuenta corriente de clientes, gestiones de cobranza y dunning
- Convenios y planes de pago, intereses por mora
- Portal de clientes y portal de soporte por token
- Leads, oportunidades, pipelines y campañas

### Ventas y Comercio

- Circuito presupuesto → venta → cobro (quote-to-cash)
- Listas de precios, catálogos y tienda online
- Punto de venta y suscripciones

### Finanzas, Contabilidad e Impuestos

- Facturación electrónica ARCA/AFIP (Factura A, B y C, FCE MiPyME) con SDK propio de WSAA, WSFEv1, WSMTXCA y WSFEX
- Motor impositivo argentino: IVA, Ingresos Brutos, Convenio Multilateral, retenciones y percepciones
- Libro IVA Digital, plan de cuentas, asientos automáticos y balances
- Bancos, cheques y e-cheq, conciliación, tesorería y ajuste por inflación
- Nómina y comisiones

### Stock y Producción

- Inventario, lotes y producción
- Gestión de calidad (QMS), activos y depreciación

### Copiloto IA

- Consultas en lenguaje natural sobre saldos, deudas, stock y ventas
- Acciones sobre el negocio (facturar, registrar cobros, enviar links de pago) siempre con confirmación explícita
- Servidor MCP propio que expone las operaciones del ERP como herramientas
- Biblioteca de técnicas de análisis compartida para el copiloto
- Búsqueda semántica sobre los datos con pgvector

## Stack Técnico

- **SvelteKit 2 + Svelte 5** sobre **Bun**, en un monorepo con paquetes propios (`afip-sdk`, `tax-engine`, `mp-sdk`, `ai-prompts`)
- **MikroORM + PostgreSQL** con pgvector, multi-tenant por organización
- **Graphile Worker** para tareas asíncronas y procesos programados por organización
- **Anthropic SDK y OpenAI SDK** para el copiloto, sobre un **servidor MCP** propio
- Gateways de pago argentinos: **MercadoPago**, MODO, Ualá y Naranja X
- Autenticación propia con OAuth (Google/Facebook) y 2FA, RBAC por módulo
- Interfaz en español con i18n (Paraglide), temas oscuro y claro, sistema de diseño propio "Pampa"
- App móvil en **Expo** para consultar y aprobar desde el teléfono
- Despliegue con **Docker Compose** en VPS, túnel de Cloudflare y backups diarios
- Tests unitarios con bun:test y E2E con Playwright

## Diferenciales

- Un solo sistema en lugar de varios, con el contador invitado dentro de la organización
- Copiloto IA que opera sobre los datos reales, no un chat genérico, y que nunca actúa sin confirmación
- Hecho para la normativa argentina: ARCA, condiciones de IVA, Libro IVA Digital, cheques y retenciones
- Montos, saldos y vencimientos legibles de un vistazo, porque en una PyME el número es lo que genera confianza
