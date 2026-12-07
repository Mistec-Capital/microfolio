---
title: 'Fausto - ERP with an AI Copilot for SMEs'
description: 'Multi-company ERP for Argentine SMEs that brings together CRM, customer accounts and collections, sales, inventory, production, accounting and ARCA electronic invoicing in a single database, with an AI copilot that queries and operates on business data, asking for confirmation before every action.'
location: 'Posadas, Misiones, Argentina'
tags: ['ERP', 'CRM', 'AI', 'copilot', 'MCP', 'AFIP', 'ARCA', 'electronic invoicing', 'MercadoPago', 'sveltekit', 'saas', 'Argentina', 'SMEs']
authors:
  - name: 'MisTec'
    role: 'Product and full stack development'
---

## Description

Fausto is an ERP with an artificial intelligence copilot designed for the tax and operational reality of Argentine SMEs: retailers, distributors, workshops and service companies. It brings together in a single system what usually lives spread across three or four tools: invoicing, customer accounts, inventory, purchasing, treasury, accounting and payroll.

The differentiator is the copilot: rather than a chatbot bolted on the side, it is an assistant that works on the business's real data through MCP tools. It can answer "who has owed me money for more than 30 days?" or prepare a payment link for a customer, and before moving a single peso it always asks for confirmation.

It is multi-company: each organization is a separate space, with public sign-up and email verification, editions that enable modules according to the plan, and presets by type of business.

## Modules

### Customers, Collections and CRM

- Customer accounts, collection management and dunning
- Payment agreements and plans, late-payment interest
- Customer portal and token-based support portal
- Leads, opportunities, pipelines and campaigns

### Sales and Commerce

- Quote → sale → payment cycle (quote-to-cash)
- Price lists, catalogs and online store
- Point of sale and subscriptions

### Finance, Accounting and Taxes

- ARCA/AFIP electronic invoicing (Invoice A, B and C, FCE MiPyME) with a proprietary SDK for WSAA, WSFEv1, WSMTXCA and WSFEX
- Argentine tax engine: VAT, Ingresos Brutos, Convenio Multilateral, withholdings and perceptions
- Libro IVA Digital, chart of accounts, automatic journal entries and balance sheets
- Banks, checks and e-cheq, reconciliation, treasury and inflation adjustment
- Payroll and commissions

### Inventory and Production

- Inventory, batches and production
- Quality management (QMS), assets and depreciation

### AI Copilot

- Natural-language queries about balances, debts, inventory and sales
- Business actions (invoicing, recording payments, sending payment links), always with explicit confirmation
- Proprietary MCP server that exposes ERP operations as tools
- Shared library of analysis techniques for the copilot
- Semantic search over the data with pgvector

## Tech Stack

- **SvelteKit 2 + Svelte 5** on **Bun**, in a monorepo with in-house packages (`afip-sdk`, `tax-engine`, `mp-sdk`, `ai-prompts`)
- **MikroORM + PostgreSQL** with pgvector, multi-tenant by organization
- **Graphile Worker** for asynchronous tasks and scheduled processes per organization
- **Anthropic SDK and OpenAI SDK** for the copilot, on a proprietary **MCP server**
- Argentine payment gateways: **MercadoPago**, MODO, Ualá and Naranja X
- In-house authentication with OAuth (Google/Facebook) and 2FA, per-module RBAC
- Spanish interface with i18n (Paraglide), dark and light themes, in-house "Pampa" design system
- Mobile app in **Expo** to check and approve from the phone
- Deployment with **Docker Compose** on a VPS, Cloudflare tunnel and daily backups
- Unit tests with bun:test and E2E with Playwright

## Key Differentiators

- One system instead of several, with the accountant invited into the organization
- An AI copilot that operates on real data, not a generic chat, and never acts without confirmation
- Built for Argentine regulations: ARCA, VAT conditions, Libro IVA Digital, checks and withholdings
- Amounts, balances and due dates readable at a glance, because in an SME the numbers are what build trust
