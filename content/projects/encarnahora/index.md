---
title: 'EncarnAhora - Plataforma Comercial y Turística de Encarnación'
date: '2026-05-01'
location: 'Encarnación, Paraguay'
coordinates: [-27.3309, -55.8745]
description: 'Prototipo navegable de una plataforma digital para la zona comercial de Encarnación: mapa 3D con comercios y ofertas para el turista, panel para el comerciante y tablero de datos para la Municipalidad. En español, portugués e inglés.'
type: 'gobierno-digital'
tags: ['turismo', 'comercio', 'mapas', 'maplibre', 'sveltekit', 'pwa', 'i18n', 'smart city', 'paraguay']
authors:
  - name: 'MisTec'
    role: 'Diseño y desarrollo'
status: 'en desarrollo'
featured: false
---

## Descripción

EncarnAhora es un prototipo de alta fidelidad de una plataforma digital para la zona comercial de Encarnación, Paraguay, la ciudad cabecera del puente San Roque González con Posadas. Conecta en un mismo sistema a tres actores: el turista que cruza a comprar o a pasear, el comerciante que quiere llegar a él y la Municipalidad, que necesita datos para decidir.

Está pensado para presentarse a autoridades locales, a la cámara de comercio y a posibles sponsors: es un showcase navegable que se siente como producto terminado, con datos de demostración sobre un esquema de producción real, combinados con información pública oficial de la ciudad.

## Las tres vistas

### Turista

- **Mapa 3D de la ciudad** con comercios por zona (Circuito Comercial, Centro, Costanera, Shoppings, Puente), edificios en volumen, rotación y modo satelital
- **Ofertas en vivo** con cuenta regresiva, filtros por medio de pago (acepta pesos argentinos, tax-free, abierto ahora, cerca de mí)
- **Eventos** de la ciudad, como el Carnaval Encarnaceno
- **Pasaporte gamificado**: circuitos con sellos, niveles y premios canjeables, incluyendo los circuitos turísticos oficiales de la Municipalidad con sus paradas reales
- **Información práctica**: estado de las playas según el aviso oficial, servicios para el visitante y estacionamiento con la tarifa oficial
- **Cámara municipal en vivo de la Costanera**, integrada en el panel de información
- Ficha pública de cada comercio

### Comerciante

Panel con la ficha del comercio, gestión de ofertas, analítica de visitas y planes de suscripción.

### Municipalidad

Tablero institucional con mapa de calor de actividad (hexágonos H3), estado del puente, reportes, listado de comercios y una capa de zonificación urbana (FOT) real.

## Stack Técnico

- **SvelteKit 2 con Svelte 5** y TypeScript estricto
- **MapLibre GL** con mapas vectoriales de MapTiler y estilos propios (claro y oscuro)
- **deck.gl** para las capas analíticas en 3D
- **Paraglide** para la interfaz en español, portugués e inglés
- **Tailwind CSS 4** y componentes shadcn-svelte
- PWA instalable y diseño responsive para celular
- Preparado para despliegue en Cloudflare Pages

## Diferenciales

- Una sola plataforma para turista, comercio y gobierno local
- Pensada para la realidad de frontera: pagos en pesos, tax-free y estado del puente
- Datos públicos oficiales de la Municipalidad integrados en la experiencia
- Trilingüe para el visitante argentino, brasileño y extranjero
- Presentación ejecutiva incluida en la propia aplicación, exportable a PDF
