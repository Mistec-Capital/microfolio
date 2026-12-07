---
title: 'MiFactura - Multi-company Electronic Invoicing'
description: 'Multi-tenant invoicing platform that issues electronic invoices through ARCA (AFIP), where each company invoices under its own CUIT, with collections via MercadoPago payment links and subscriptions confirmed by webhook.'
location: 'Posadas, Misiones, Argentina'
tags: ['electronic invoicing', 'arca', 'afip', 'multi-tenant', 'mercadopago', 'webhooks', 'rest api', 'sveltekit', 'postgresql']
authors:
  - name: 'MisTec'
    role: 'Full Stack Development'
---

## Description

MiFactura is an invoicing platform designed to manage several companies from a single installation. Each company has its own customers, products, numbering and tax configuration, and issues electronic invoices through ARCA (formerly AFIP) with its own CUIT and certificate: the system is not a single issuer but a multi-issuer orchestrator.

On top of invoicing it adds collections: MercadoPago payment links and subscriptions per company, with payment confirmations received via webhook.

## Features

### ARCA Electronic Invoicing

- ARCA configuration per company: CUIT, certificate and key (encrypted in the database), testing or production environment
- Issuing of Invoice A, B or C according to the customer's VAT status, obtaining the CAE
- Explicit tax lifecycle: draft, pending authorization, authorized, rejected and voided
- Immutable authorized invoice, with a frozen copy of the data submitted
- Credit notes of the type matching the original invoice to void documents

### Business Management

- Customers with tax identity (CUIT, CUIL, DNI, passport) and contacts
- Products, tax rates, quotes and payment terms
- Payments applicable to one or several invoices, with balance and collection status per invoice
- Recurring invoices generated automatically according to their frequency
- Invoices sent by email with a PDF attachment and tracking of delivery and opening
- Per-company numbering with configurable prefix and format, and modules enabled per company

### Collections with MercadoPago

- MercadoPago credentials per company
- Payment links per invoice and checkout with success, pending and error pages
- Plans and subscriptions with pause, resume and cancellation
- Payment webhook per company with its own secret key, which updates the collection status

### Platform and Integration

- Platform panel to manage tenants and users
- REST API v1 for customers and invoices, with access tokens and customer lookup by external ID
- Roles and permissions, authentication with email verification and two-factor authentication
- Audit log, push notifications and reports generated in the background

## Tech Stack

- **SvelteKit** on **Bun**, with remote functions
- **PostgreSQL** + **MikroORM** in a layered monorepo (domain, infrastructure and application)
- **@arcasdk/core** for ARCA's invoicing web services
- **MercadoPago SDK** behind a payment provider layer, ready to add other providers
- Job worker for emails, recurring invoices and reports
- Deployment with **Docker**

## Key Strengths

- True multi-company: each company invoices and collects with its own tax and payment credentials
- Separate tax, delivery and collection statuses, faithful to the Argentine invoicing workflow
- Invoicing, collections and subscriptions on a single platform
- API and webhooks to integrate it with other systems
