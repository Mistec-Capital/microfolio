---
title: 'Gou - Mobility and Delivery Platform'
description: 'White-label ride-hailing and delivery platform: rider and driver apps, admin panel, real-time dispatch, routing, payments with MercadoPago and pricing by zone and rules. Nx monorepo with Flutter frontends and Node APIs.'
location: 'Buenos Aires, Argentina'
tags: ['mobility', 'ride-hailing', 'delivery', 'flutter', 'GraphQL', 'real time', 'MercadoPago', 'geolocation', 'white-label']
authors:
  - name: 'MisTec'
    role: 'Full Stack Development'
---

## Description

Gou is a ride-hailing style mobility and delivery platform deployed on a white-label base. It connects riders and drivers in real time, calculates fares and routes, handles payments and lets an administrator control pricing, zones and operations without touching code.

The system is organized as a multi-role ecosystem with dedicated interfaces for riders, drivers and administration, on a shared backend in a monorepo.

## Applications

### Rider App

Ride requests with fare and arrival time estimates before confirming, live driver tracking, in-app chat, payment methods (cash, wallet and MercadoPago), promo codes and ratings at the end of the ride.

### Driver App

Real-time ride offers, navigation and optimized routing, availability status, ride and earnings history, and wallet management. Optimized for use on the move.

### Admin Panel

Full control of operations: users, drivers, rides, zones and settings. No-code customization of branding, fare structure and service areas with geofences.

## Features

### Real Time and Dispatch

- Live tracking via WebSocket for drivers and riders
- Automatic fare and ETA estimate before confirmation
- Broadcast dispatch model to available drivers
- Geofences for configuration and availability by zone
- Routing and route optimization (OSRM)

### Rule-Based Pricing

Each "service" (Economy, Comfort, XL, etc.) defines which ride types it covers, which regions it applies to and how the price is calculated. Configurable, stackable multipliers:

- By time of day (time ranges)
- By distance (meter brackets)
- By day of the week
- By date range (e.g. holidays)
- Multiplier by fleet/origin zone

Predictable, configurable prices defined by fixed rules (no reactive surge pricing).

### Payments and Promotions

- Cash, wallet and card
- MercadoPago integration for wallet top-ups (top-up via Checkout API)
- Promo codes and gift cards

### Communication

- In-app chat between driver and rider
- Push notifications for ride status, payments and news
- SMS OTP (AWS)

## Tech Stack

- **Nx monorepo** with frontends and APIs in a single repository
- **Flutter** for the rider and driver apps and the admin panel (web/mobile)
- **Node.js APIs** separated by role (rider, driver, admin) and a payment gateway service
- **GraphQL** as the API layer
- **OSRM** for routing and distance calculation
- **Firebase** for notifications, **AWS** for SMS
- **Docker** for backend deployment

## Key Differentiators

- White-label: brand, colors, app names and fares configurable without code
- Multi-role, with independent native apps on a unified backend
- End-to-end real time (dispatch, tracking and chat)
- Flexible rule-based pricing (time, distance, day, date and zone)
- Local payments integrated with MercadoPago
