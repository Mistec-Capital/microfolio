---
title: 'Mi Precio - Supermarket Price Comparison'
description: 'Price comparison for supermarkets and wholesalers across Argentina: price by chain and by store, price history, shopping baskets with the total per chain, barcode scanning, price alerts and a public API.'
location: 'Argentina'
tags: ['price comparison', 'supermarkets', 'maps', 'barcode scanner', 'rest api', 'sveltekit', 'postgresql']
authors:
  - name: 'MisTec'
    role: 'Product and full stack development'
---

## Description

Mi Precio answers a simple question: where is it cheaper before you head to the supermarket? It gathers prices from supermarkets and wholesalers store by store, across the whole country. You search for a product and see how much it costs at each chain and at each nearby store.

Prices update automatically every day.

## Features

### Search and Product Page

- Search by name or by barcode (EAN), including scanning with the phone's camera
- Price by chain and by store, with the cheapest stores in your area ("near me" or by province and town)
- Retail and wholesale prices shown separately
- Price evolution over time

### Baskets

- Lists of what you always buy, with the total at each chain from cheapest to most expensive
- Splitting the shopping across several supermarkets, showing how much you save compared to buying everything in one

### Stores and References

- Store directory with a map and a product search for each store
- Fruits and vegetables with a monthly average reference price

### Alerts

- Product tracking with a target price
- Daily alert summary after each price update, with a notification bell and alert preferences

### Public API

- REST API v1 with personal keys and OpenAPI documentation
- Products, prices, stores, baskets and alerts, with a rate limit per key

### Data Loading

- Automatic daily price loading and manual loading via the command line
- Product names normalized with AI, with validation rules
- Admin panel for loads, chains and product names

## Tech Stack

- **SvelteKit** on **Bun**, built on MisTec's internal template (authentication, permissions, administration and background jobs)
- **PostgreSQL** + **MikroORM** in a layered monorepo (domain, infrastructure and application)
- **Leaflet** for maps, **Chart.js** for price history and **zxing-wasm** for barcode scanning
- PWA installable on the phone
- Deployment with **Docker**

## Key Strengths

- Prices for each store, not a chain-wide average
- Nationwide coverage with prices updated every day
- Baskets that tell you where it pays to buy each item
- Open API so other services can use the same data
