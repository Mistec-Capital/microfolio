---
title: 'Portal de Fe - App Católica de Oración'
date: '2025-10-01'
location: 'Posadas, Misiones, Argentina'
coordinates: [-27.3671, -55.8961]
description: 'App católica en español para rezar y leer todos los días: rosario guiado, lecturas del día según el calendario litúrgico, Biblia, novenas y santos, más un directorio de parroquias con horarios de misa, confesión y adoración.'
type: 'mobile-app'
tags: ['religión', 'pwa', 'calendario litúrgico', 'sveltekit', 'bun', 'postgresql', 'postgis', 'notificaciones push', 'geolocalización']
authors:
  - name: 'MisTec'
    role: 'Desarrollo Full Stack'
status: 'activo'
featured: false
---

## Descripción

Portal de Fe es una aplicación católica en español pensada para acompañar la oración diaria. Reúne en un solo lugar el rosario, las lecturas de la misa del día, la Biblia, novenas, devociones y el santoral, todo ordenado según el calendario litúrgico y la zona horaria de Argentina.

Además funciona como directorio de parroquias: cada comunidad tiene su página con horarios, eventos y avisos, y los fieles pueden buscar iglesias cercanas a su ubicación.

## Funcionalidades

### Orar

- **Santo Rosario guiado**, cuenta por cuenta, con los misterios que corresponden a cada día
- Ángelus, oraciones básicas, letanías, Vía Crucis y Liturgia de las Horas
- Novenas y devociones, con aviso al comenzar cada novena (nueve días antes de la fiesta)

### Leer y aprender

- **Lecturas del día** resueltas desde un leccionario propio a partir del día litúrgico y el ciclo, con el texto tomado de las ediciones de la Biblia incluidas en la app
- Biblia navegable por libro y capítulo
- Santoral con el santo del día, catecismo, definiciones y lecciones

### Calendario litúrgico

- Tiempos litúrgicos, fiestas móviles, témporas y días de precepto calculados para el calendario de Argentina
- Recordatorios automáticos: víspera de los días de precepto, inicio de novenas, témporas y ayuno de Cuaresma

### Parroquias y comunidad

- **Buscador de iglesias** por cercanía
- Página pública de cada parroquia con horarios de misa, confesión y adoración, eventos y avisos
- Panel "Mi Iglesia" para que cada parroquia cargue y mantenga sus horarios, eventos y avisos, con código QR para difundir su página
- Espacio de comunidad con peticiones de oración y velas virtuales

## Stack Técnico

- **SvelteKit** sobre **Bun**, instalable como PWA
- **PostgreSQL + PostGIS** para el directorio y la búsqueda geográfica de iglesias
- **MikroORM** con migraciones, en un monorepo de capas (dominio, infraestructura y aplicación)
- **graphile-worker** para jobs en segundo plano: emails, notificaciones push y recordatorios litúrgicos
- Notificaciones web push y en vivo por SSE
- Tests con Vitest sobre la lógica de fechas litúrgicas, y despliegue con Docker

## Diferenciales

- Contenido propio y local: lecturas y textos bíblicos resueltos dentro de la app, sin depender de sitios de terceros
- Todo ordenado por el calendario litúrgico argentino, con avisos en el momento justo
- Une la oración personal con la vida de la parroquia: horarios reales y cercanos en la misma app
- Arquitectura in-house sobre SvelteKit, Postgres y un worker propio, sin servicios externos de pago
