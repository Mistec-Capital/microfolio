---
title: 'MiFactura - Facturación Electrónica Multi-empresa'
date: '2025-12-01'
location: 'Posadas, Misiones, Argentina'
coordinates: [-27.3671, -55.8961]
description: 'Plataforma multi-tenant de facturación con emisión de comprobantes electrónicos ante ARCA (AFIP), donde cada empresa factura con su propio CUIT, y cobros por links de pago y suscripciones de MercadoPago confirmados por webhook.'
type: 'saas'
tags: ['facturación electrónica', 'arca', 'afip', 'multi-tenant', 'mercadopago', 'webhooks', 'api rest', 'sveltekit', 'postgresql']
authors:
  - name: 'MisTec'
    role: 'Desarrollo Full Stack'
status: 'activo'
featured: false
---

## Descripción

MiFactura es una plataforma de facturación pensada para administrar varias empresas desde una misma instalación. Cada empresa tiene sus propios clientes, productos, numeración y configuración fiscal, y emite facturas electrónicas ante ARCA (ex AFIP) con su propio CUIT y certificado: el sistema no es un único emisor, sino un orquestador multi-emisor.

Sobre la facturación suma cobranza: links de pago y suscripciones de MercadoPago por empresa, con la confirmación de pagos recibida por webhook.

## Funcionalidades

### Facturación Electrónica ARCA

- Configuración de ARCA por empresa: CUIT, certificado y clave (cifrados en la base), ambiente de homologación o producción
- Emisión de Factura A, B o C según la condición frente al IVA del cliente, con obtención de CAE
- Ciclo fiscal explícito: borrador, pendiente de autorización, autorizada, rechazada y anulada
- Factura autorizada inmutable, con una copia congelada de los datos enviados
- Notas de crédito del tipo correspondiente a la factura original para anular comprobantes

### Gestión Comercial

- Clientes con identidad fiscal (CUIT, CUIL, DNI, pasaporte) y contactos
- Productos, alícuotas, presupuestos y condiciones de pago
- Pagos aplicables a una o varias facturas, con saldo y estado de cobro por factura
- Facturas recurrentes generadas automáticamente según su frecuencia
- Envío de facturas por email con PDF adjunto y seguimiento de envío y lectura
- Numeración propia por empresa, con prefijo y formato configurables, y módulos activables por empresa

### Cobros con MercadoPago

- Credenciales de MercadoPago por empresa
- Links de pago por factura y checkout con páginas de éxito, pendiente y error
- Planes y suscripciones con pausa, reanudación y cancelación
- Webhook de pagos por empresa con clave secreta propia, que actualiza el estado de cobro

### Plataforma e Integración

- Panel de plataforma para administrar tenants y usuarios
- API REST v1 de clientes y facturas, con tokens de acceso y búsqueda de clientes por ID externo
- Roles y permisos, autenticación con verificación de email y segundo factor
- Auditoría, notificaciones push y reportes generados en segundo plano

## Stack Técnico

- **SvelteKit** sobre **Bun**, con remote functions
- **PostgreSQL** + **MikroORM** en un monorepo de capas (dominio, infraestructura y aplicación)
- **@arcasdk/core** para los web services de facturación de ARCA
- **SDK de MercadoPago** detrás de una capa de proveedor de pagos, preparada para sumar otros proveedores
- Worker de jobs para emails, facturas recurrentes y reportes
- Despliegue con **Docker**

## Diferenciales

- Multi-empresa real: cada empresa factura y cobra con sus propias credenciales fiscales y de pago
- Estados fiscal, de envío y de cobro separados, fieles al circuito de facturación argentino
- Facturación, cobranza y suscripciones en una sola plataforma
- API y webhooks para integrarla con otros sistemas
