---
title: 'EncarnAhora - Commercial and Tourism Platform for Encarnación'
description: 'Navigable prototype of a digital platform for Encarnación''s shopping district: a 3D map with shops and deals for tourists, a dashboard for merchants and a data panel for the Municipality. In Spanish, Portuguese and English.'
location: 'Encarnación, Paraguay'
tags: ['tourism', 'commerce', 'maps', 'maplibre', 'sveltekit', 'pwa', 'i18n', 'smart city', 'Paraguay']
authors:
  - name: 'MisTec'
    role: 'Design and development'
---

## Description

EncarnAhora is a high-fidelity prototype of a digital platform for the shopping district of Encarnación, Paraguay, the city at the end of the San Roque González bridge from Posadas. It connects three actors in a single system: the tourist who crosses over to shop or sightsee, the merchant who wants to reach them, and the Municipality, which needs data to make decisions.

It is designed to be presented to local authorities, the chamber of commerce and potential sponsors: a navigable showcase that feels like a finished product, with demo data on a real production schema, combined with official public information from the city.

## The three views

### Tourist

- **3D city map** with shops by zone (Circuito Comercial, Centro, Costanera, Shoppings, Puente), extruded buildings, rotation and satellite mode
- **Live deals** with countdown, filters by payment method (accepts Argentine pesos, tax-free, open now, near me)
- City **events**, such as the Carnaval Encarnaceno
- **Gamified passport**: routes with stamps, levels and redeemable prizes, including the Municipality's official tourist routes with their real stops
- **Practical information**: beach status according to the official notice, visitor services and parking with the official rate
- **Live municipal camera of the Costanera**, built into the information panel
- Public profile for each shop

### Merchant

Dashboard with the shop profile, deal management, visit analytics and subscription plans.

### Municipality

Institutional dashboard with an activity heat map (H3 hexagons), bridge status, reports, a list of shops and a real urban zoning (FOT) layer.

## Tech Stack

- **SvelteKit 2 with Svelte 5** and strict TypeScript
- **MapLibre GL** with MapTiler vector maps and custom styles (light and dark)
- **deck.gl** for 3D analytical layers
- **Paraglide** for the interface in Spanish, Portuguese and English
- **Tailwind CSS 4** and shadcn-svelte components
- Installable PWA and responsive design for mobile
- Ready for deployment on Cloudflare Pages

## Key Differentiators

- A single platform for tourists, merchants and local government
- Built for the border reality: payments in pesos, tax-free shopping and bridge status
- Official public data from the Municipality integrated into the experience
- Trilingual for Argentine, Brazilian and international visitors
- Executive presentation included in the application itself, exportable to PDF
