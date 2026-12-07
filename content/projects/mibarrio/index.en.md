---
title: 'Mi Country - Management for Country Clubs and Gated Communities'
description: 'Management platform for country clubs, gated communities and clubs: member portal, monthly billing with interest and payment plans, online payments (MercadoPago and Getnet), automatic debit, AI-reviewed transfer receipts, amenity bookings, gatehouse, remote gates and live cameras. Installable as a PWA.'
location: 'Argentina'
tags: ['country clubs', 'gated communities', 'clubs', 'sveltekit', 'mercadopago', 'getnet', 'arca', 'cameras', 'access control', 'pwa']
authors:
  - name: 'MisTec'
    role: 'Development and architecture'
---

## Description

Mi Country is a platform for managing country clubs, gated communities and clubs. It brings together in a single system the collection of dues and fees, member relations, bookings of common spaces and site security: gatehouse, gates and cameras.

It has two sides: an **admin panel** for the club's team and a **member portal** where each owner views and pays their invoices, books amenities, opens tickets and follows the news. It installs on the phone as a PWA, with push notifications and its own screen when there is no connection.

## Member Portal

- Monthly invoices and their details, with an early-payment discount
- Online payment with MercadoPago or Getnet
- Upload of transfer receipts (the club can disable it)
- Enrollment in automatic card debit, when the club enables it
- Payment history and account statement
- Amenity bookings in four steps: space, date, time slot and confirmation
- Maintenance tickets with tracking
- News, community chat by rooms and push notifications
- Gate opening and camera view from the app
- Account with email verification and two-factor authentication (2FA)

## Admin Panel

### Collections

- Monthly generation of draft invoices and publication to members
- Rates by property category, extra services, surcharges and special assessments
- Late-payment interest by rate, with rounding, and automatic update of overdue invoices
- Payment plans for debts
- Recording and allocation of payments, with protection against duplicate payments
- ARCA electronic invoicing
- Automatic card debit: submissions and reconciliation

### AI-Assisted Receipts

When a member uploads a transfer receipt, an AI model extracts the date, amount and transaction details so the administrator can review and approve it faster. The extracted data is shown as a suggestion and the final approval remains in the administrator's hands.

### Access and Security

- **Gatehouse**: entry log with history
- **Access points**: remote gate opening through Tuya and IFTTT integrations
- **Live cameras**: integration with Hik-Connect and EZVIZ, viewable from the panel and the member portal
- **Map** of the site with lots and properties

### Communication and Operations

- News with a push alert when published
- Push notifications, chat and rooms
- Maintenance tickets
- Reports exportable to Excel, generated in the background
- Users, administrators with per-section permissions and audit of actions and errors

## Tech Stack

- **SvelteKit + Svelte 5** with remote functions, on **Bun**
- **Tailwind CSS 4 + daisyUI 5**, with custom light and dark themes
- **MikroORM 7 + PostgreSQL**, in a monorepo with domain, application and infrastructure packages
- **Temporal API** for dates, due days and a configurable club time zone
- Separate **job worker** for emails, push, ARCA invoicing and reports
- **Web Push** and installable PWA
- Integrations: **MercadoPago**, **Getnet**, **ARCA**, **Hik-Connect**, **EZVIZ**, **Tuya**, **IFTTT**
- Deployment with **Docker**

## Key Strengths

- Complete collections: monthly billing, interest, payment plans, online payments and automatic debit
- AI-assisted receipt review
- Integrated security: gatehouse, remote gates and cameras on the same platform
- Member portal installable on the phone, with push notifications
- Integrations enabled per club from the settings, without touching code
