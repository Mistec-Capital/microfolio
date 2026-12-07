---
title: 'Mistec POS - Counter Point of Sale'
description: 'Counter point of sale adapted to Argentina: real payments with cash (with change), MercadoPago Point, QR/transfer and card via POSnet, manual discounts and surcharges, held sales, cash register reconciliation and AFIP electronic invoicing. Shares the Medusa backend with the online store.'
location: 'Posadas, Argentina'
tags: ['pos', 'point of sale', 'medusa', 'sveltekit', 'mercadopago', 'afip', 'cash reconciliation', 'argentina', 'retail']
authors:
  - name: 'MisTec'
    role: 'Full Stack Development'
---

## Description

Mistec POS is a counter point of sale designed for Argentine retail. It runs on the same Medusa commerce backend as the online store, so catalog, stock, prices and orders are a single source of truth: what is sold in the shop and what is sold online share the same inventory.

The interface is optimized for fast checkout: catalog by category, a quick cart, payment method selection and receipt issuing.

## Features

### Real Payments (Argentina)

Four payment methods typical of a shop counter, with the method used recorded on the Medusa order:

- **Cash with live change**: "Pays with $" input, on-screen change calculation and the charge button locked if the amount falls short
- **MercadoPago Point** (physical reader): asynchronous payment confirmed by polling, with a "waiting for the reader" modal and an option to cancel
- **QR / transfer**: with an optional receipt reference field
- **Card via POSnet / external Lapos**: with batch/transaction number

### Discounts and Surcharges

Manual adjustment on the sale total, as a percentage or in pesos, free-form and uncapped, as at a typical Argentine checkout. The adjustment is reflected in the order total, so it flows consistently to the cash register, invoice and receipt.

### Cash Register Operations

- Held sales (park and resume tickets)
- Cash register reconciliation: every sale recorded for opening, closing and control
- Operator/cashier login
- Customer management linked to the sale
- On-screen sales receipt

### Electronic Invoicing

AFIP/ARCA electronic invoice issuing with CAE retrieval, building the amount to invoice from the order total.

## Tech Stack

- **Medusa** as the commerce backend, shared with the online store
- **SvelteKit** for the POS interface, talking to Medusa's Store API
- **Custom payment providers** in the backend (`manual-pos`, `mp-point`) and a subscriber that automatically captures the payment when the order is placed
- **MercadoPago Point** with a simulation flag to test the full flow without a physical reader
- **PWA / offline** roadmap to keep selling in cash without a connection and sync when the network returns
- **Turborepo** monorepo shared with the backend and the storefront

## Key Strengths

- Same backend as the online store: stock, prices and orders unified between shop and online
- Real payments adapted to Argentina (cash, MercadoPago Point, QR, POSnet)
- Manual discounts/surcharges that consistently affect the cash register, invoice and receipt
- Complete counter operations: held sales, reconciliation and cashier login
- AFIP electronic invoicing integrated into the sales flow
