---
title: 'MiTurno - Online Appointments and Bookings'
description: 'Multi-business booking system for sports courts, pet services and other industries: branch search on a map, step-by-step online booking, deposits with MercadoPago, recurring bookings, tournaments with fixtures and an admin panel per business.'
location: 'Posadas, Misiones, Argentina'
tags: ['appointments', 'bookings', 'sports courts', 'tournaments', 'mercadopago', 'sveltekit', 'postgis', 'multi-business', 'saas']
authors:
  - name: 'MisTec'
    role: 'Full Stack Development'
---

## Description

MiTurno is an online appointment and booking platform for several businesses at once: sports courts, pet services and any industry that works with a schedule. Each business has its branches, resources and services; the public finds the nearest branch, picks a time slot and confirms the booking by paying a deposit.

On top of the booking core, a **tournaments** module was added for clubs and organizers, with registration, payment and fixture building.

## Online Booking

- **Search by proximity and category**, with a map of branches
- **Step-by-step booking wizard**: service, resource, date and time, details and payment
- Time-slot board per court to see availability at a glance
- **Deposit with MercadoPago** (Checkout Pro), visible before confirming
- Confirmation or failure screens when returning from payment
- Unpaid deposits expire automatically and free up the time slot

## Business Panel

- Live dashboard and booking calendar
- **Recurring bookings** (e.g. a fixed weekly court), generated automatically
- Branches, resource groups and procedures with duration and price
- Team with roles and email invitations
- Quick switching between businesses for those who manage more than one
- Linking each business's MercadoPago account via OAuth
- Reports, notifications and audit log

## Tournaments

- Creation of football and padel tournaments with sport, format and category
- Public tournament page and tournament search on a map
- Organizer profile and payment settings
- Building groups and fixtures, with times and courts assigned manually or automatically
- Configurable match rules and group format

## Tech Stack

- **SvelteKit + Svelte 5** with remote functions, on **Bun**
- **MikroORM 7 + PostgreSQL/PostGIS**: geographic branch search and a database constraint that prevents overlapping bookings
- **graphile-worker** for jobs: deposit expiration and generation of recurring bookings
- **MercadoPago** Checkout Pro + marketplace OAuth, with a signed webhook
- **Tailwind CSS 4 + daisyUI 5**
- Monorepo with domain, application and infrastructure packages; deployment with **Docker**

## Key Strengths

- Multi-business and multi-branch from a single platform
- Public booking with an online deposit, without the business having to step in
- Overlapping bookings impossible by design, guaranteed in the database
- Tournaments integrated into the same court schedule
- Payments go directly to each business's MercadoPago account
