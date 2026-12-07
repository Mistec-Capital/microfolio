---
title: 'Fattivo - Field Service Management'
description: 'Multi-tenant SaaS for field service businesses (plumbing, electrical, HVAC and other trades) covering the customer → quote → job → invoice → payment cycle, with a web app for the office, an Android app for technicians, an AI assistant and a public directory where neighbors request services.'
location: 'Rome, Italy'
tags: ['saas', 'field services', 'field service', 'mobile', 'expo', 'sveltekit', 'online payments', 'WhatsApp', 'AI', 'offline', 'marketplace', 'multi-tenant']
authors:
  - name: 'MisTec'
    role: 'Product and full stack development'
---

## Description

Fattivo is a management platform for field service businesses: plumbers, electricians, HVAC technicians and, through trade-specific adaptation, other trades and appointment-based services as well. It organizes the team's day from start to finish: the job is quoted and scheduled, the technician closes it from the phone, and the invoice goes out with the same line items and the same totals.

It consists of two applications on a single backend: a web app for whoever coordinates from the office and a mobile app for whoever works out in the field. Both write to the same jobs in real time and share the same business rules.

## Features

### Sales Cycle

- Customer records with address, contact details, notes to keep in mind and a history of jobs, quotes and invoices
- Quotes built from a service catalog with prices and taxes, approvable by the customer from a public link, without creating an account
- Automatic conversion of an approved quote into a job, and of a completed job into an invoice
- Invoices with due dates, partial payments, PDF and payment by cash, bank transfer or online payment
- Delivery via WhatsApp and email with configurable templates

### Scheduling and Field Work

- Weekly schedule per technician, day view and conflict warnings when two jobs overlap
- "Today" screen for the technician: what's next, how to get there and whom to call
- Job notes and photos, and job completion from the phone
- Offline queue in the app for field actions, with idempotent retries when the signal comes back
- Owner, administrator, coordinator and technician roles; technicians see only the jobs assigned to them

### AI Assistant

- Natural-language questions about the business, answered with real data and the permissions of the person asking
- Proposed actions (schedule, reschedule, record a payment, add a note) that run only after confirmation
- Voice dictation and spoken answers, with a hands-free mode on the phone
- Drafts of follow-up messages and review requests, with human review
- Optional activation per organization and monthly usage caps

### Marketing and Marketplace

- Tracking of inquiries, unanswered quotes and customers to retain
- Public business profile with 1 to 5 star reviews that can only come from completed jobs
- Public directory by trade and location, built on a proprietary database of towns and neighborhoods, with maps
- Neighbor requests: the neighbor posts what they need, local businesses respond with messages and proposals, and the chosen one confirms the job

### Operations

- Trade-specific onboarding with suggested services and each business's own vocabulary (job, appointment, visit)
- Reports with a selectable period and comparison against the previous period
- Built-in manual, guided tours and videos for each screen
- Interface in Spanish and English
- Platform panel to manage organizations

## Tech Stack

- **Bun monorepo** with a layered architecture: `domain`, `application`, `infrastructure` and `api-client`
- **SvelteKit** for the web app and the REST API consumed by the mobile app
- **Expo / React Native** for the field app, distributed as an Android APK
- **MikroORM + PostgreSQL (PostGIS)**, multi-tenant with filtering by organization
- **graphile-worker** for emails, push notifications, PDFs and scheduled tasks
- **Payment gateway** with signature-verified webhooks
- **DeepSeek** for the assistant and AI drafts, on the server side
- **Google Maps** on web and mobile
- Production on a VPS with **Docker Compose**, Cloudflare tunnel and daily backups
- Unit and integration tests with Bun, Jest on mobile and E2E with Playwright on mobile and desktop

## Key Differentiators

- From quote to payment without retyping: each step carries over into the next
- The office and the field looking at the same data in real time
- Designed for the day-to-day of the trade: taxes based on the business's tax status, online payments and WhatsApp
- An AI assistant that queries and proposes, but never writes without confirmation
- A two-sided marketplace that connects neighbors with local businesses
