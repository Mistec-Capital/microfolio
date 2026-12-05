---
title: 'Mi Country - Gestión de Countries y Barrios Cerrados'
date: '2025-11-01'
location: 'Argentina'
coordinates: [-27.713053, -54.9209698]
description: 'Plataforma de gestión para countries, barrios cerrados y clubes: portal del socio, facturación mensual con intereses y convenios, pagos online (MercadoPago y Getnet), débito automático, comprobantes de transferencia revisados con IA, reservas de amenities, portería, portones remotos y cámaras en vivo. Instalable como PWA.'
type: 'saas'
tags: ['countries', 'barrios cerrados', 'clubes', 'sveltekit', 'mercadopago', 'getnet', 'arca', 'cámaras', 'control de acceso', 'pwa']
authors:
  - name: 'MisTec'
    role: 'Desarrollo y arquitectura'
status: 'activo'
featured: true
---

## Descripción

Mi Country es una plataforma para administrar countries, barrios cerrados y clubes. Reúne en un solo sistema la cobranza de cuotas y expensas, la relación con los socios, las reservas de espacios comunes y la seguridad del predio: portería, portones y cámaras.

Tiene dos caras: un **panel de administración** para el equipo del club y un **portal del socio** donde cada propietario ve y paga sus facturas, reserva amenities, abre tickets y sigue las novedades. Se instala en el celular como PWA, con notificaciones push y una pantalla propia cuando no hay conexión.

## Portal del Socio

- Facturas del mes y su detalle, con descuento por pronto pago
- Pago online con MercadoPago o Getnet
- Carga de comprobantes de transferencia (el club puede desactivarla)
- Adhesión al débito automático con tarjeta, cuando el club lo habilita
- Historial de pagos y estado de cuenta
- Reservas de amenities en cuatro pasos: espacio, fecha, horario y confirmación
- Tickets de mantenimiento con seguimiento
- Noticias, chat comunitario por salas y notificaciones push
- Apertura de portones y vista de cámaras desde la app
- Cuenta con verificación de email y segundo factor (2FA)

## Panel de Administración

### Cobranza

- Generación mensual de facturas en borrador y publicación a los socios
- Tarifas por categoría de propiedad, servicios extra, recargos y cuotas extraordinarias
- Intereses por mora por tasa, con redondeo, y actualización automática de facturas vencidas
- Convenios de pago para deudas
- Registro e imputación de pagos, con protección contra pagos duplicados
- Facturación electrónica ARCA
- Débito automático con tarjeta: presentaciones y conciliación

### Comprobantes con IA

Cuando un socio sube un comprobante de transferencia, un modelo de IA extrae fecha, monto y datos de la operación para que el administrador revise y apruebe más rápido. Los datos extraídos se muestran como sugerencia y la aprobación final queda en manos del administrador.

### Accesos y Seguridad

- **Portería**: registro de ingresos con historial
- **Puntos de acceso**: apertura remota de portones mediante integraciones Tuya e IFTTT
- **Cámaras en vivo**: integración con Hik-Connect y EZVIZ, visibles desde el panel y el portal del socio
- **Mapa** del predio con lotes y propiedades

### Comunicación y Operación

- Noticias con aviso push al publicarse
- Notificaciones push, chat y salas
- Tickets de mantenimiento
- Reportes exportables a Excel, generados en segundo plano
- Usuarios, administradores con permisos por sección y auditoría de acciones y errores

## Stack Técnico

- **SvelteKit + Svelte 5** con remote functions, sobre **Bun**
- **Tailwind CSS 4 + daisyUI 5**, con tema claro y oscuro propios
- **MikroORM 7 + PostgreSQL**, en monorepo con paquetes de dominio, aplicación e infraestructura
- **Temporal API** para fechas, días de vencimiento y zona horaria del club configurable
- **Worker de jobs** separado para emails, push, facturación ARCA y reportes
- **Web Push** y PWA instalable
- Integraciones: **MercadoPago**, **Getnet**, **ARCA**, **Hik-Connect**, **EZVIZ**, **Tuya**, **IFTTT**
- Despliegue con **Docker**

## Diferenciales

- Cobranza completa: facturación mensual, intereses, convenios, pagos online y débito automático
- Revisión de comprobantes asistida por IA
- Seguridad integrada: portería, portones remotos y cámaras en la misma plataforma
- Portal del socio instalable en el celular, con notificaciones push
- Integraciones activables por club desde la configuración, sin tocar código
