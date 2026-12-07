---
title: 'Leidos - BookMarket'
description: 'Marketplace for buying and selling used books with pickup branches, an integrated virtual wallet and online payments.'
location: 'Posadas, Misiones, Argentina'
tags: ['marketplace', 'e-commerce', 'books', 'circular economy', 'branches', 'wallet', 'MercadoPago', 'culture']
authors:
  - name: 'MisTec'
    role: 'Full Stack Development'
---

## Overview

Leidos is a marketplace for buying and selling used books that combines the convenience of e-commerce with the trust of brick-and-mortar bookstores. Sellers list their books and buyers reserve them online to pick them up at one of the system's branches, which check the condition of each copy before handover. The platform includes a virtual wallet with held and available balances, integrated MercadoPago payments and a complete admin panel for bookstores and administrators.

## Features for Buyers

- Advanced search by title, author, genre and price
- Reservation at nearby branches
- Integrated payments: MercadoPago, virtual wallet and cash
- Real-time order tracking
- Order status notifications
- Shopping cart and checkout process
- Unique pickup code

## Features for Sellers

- Book listings with photos and description
- Stock management per branch
- Sales panel with full history
- Confirmation of orders and pickups
- Public seller profile
- Automatic sale notifications

## Branch System

- Physical branches configurable as pickup points
- Book condition check before handover
- Pickup code validation
- Inventory distributed across branches
- Geolocation to find nearby branches

## Technical Details

- SvelteKit 2 + Svelte 5 with Runes on the frontend
- TypeScript end-to-end
- Tailwind CSS 4 + DaisyUI
- PostgreSQL 18 + PostGIS for geospatial data
- MikroORM 6 for data access
- Minio (S3-compatible) for image storage
- Graphile Worker for background jobs
- MercadoPago SDK for online payments
- Real-time push notifications

## Social and Cultural Impact

Leidos makes used books more accessible and puts brick-and-mortar bookstores back in the spotlight:

- **Democratizes** access to culture with affordable prices
- **Strengthens** independent bookstores with a new digital channel
- **Encourages** the circular economy and a second life for books
- **Reduces** cultural and environmental waste
- **Connects** the reading community with local branches
