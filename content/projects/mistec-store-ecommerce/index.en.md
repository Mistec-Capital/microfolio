---
title: 'Mistec Store - Headless Ecommerce'
description: 'Headless online store built on Medusa and SvelteKit: multi-region catalog, cart with promotions, multi-step checkout with shipping and payment, customer accounts with order history. Commerce backend shared with the POS.'
location: 'Posadas, Argentina'
tags: ['ecommerce', 'headless', 'medusa', 'sveltekit', 'multi-region', 'checkout', 'cart', 'stripe']
authors:
  - name: 'MisTec'
    role: 'Full Stack Development'
---

## Description

Mistec Store is a headless online store: a decoupled storefront that consumes the Store API of a Medusa commerce backend. Catalog, inventory, prices and orders live in a single backend, which also powers the counter POS, keeping one source of truth for the entire commercial operation.

The frontend is built with SvelteKit, with automatic country detection and multi-region support to sell in different currencies and shipping zones.

## Features

### Catalog

- Browsing by categories and collections
- Product page with variant selection (size, color, etc.)
- Listings with prices and availability by region
- Automatic country detection and routing by `countryCode`

### Cart and Promotions

- Persistent cart with quantity management
- Application of promo codes and discounts
- Calculation of totals by region and currency

### Multi-step Checkout

- Shipping details and fulfillment method selection
- Payment method selection (optional Stripe integration)
- Order confirmation and placement

### Customer Accounts

- Sign-up and login
- Order history and details of each purchase
- Address management
- Order transfer between accounts

## Tech Stack

- **Medusa** as the commerce backend (catalog, inventory, carts, orders, regions)
- **SvelteKit** for the storefront, with server-side data loading per route
- **Headless architecture**: the frontend talks to Medusa's Store API
- **Multi-region** with configurable currencies and shipping zones
- **Stripe** as the payment gateway (optional)
- **Turborepo** monorepo shared with the backend and the POS

## Key Strengths

- Headless: the storefront is independent and replaceable without touching the backend
- Single commerce backend shared with the POS (unified stock, prices and orders)
- Multi-region and multi-currency with automatic country detection
- Catalog with Medusa's native variants and promotions
- Server-side rendering with SvelteKit for good performance and SEO
