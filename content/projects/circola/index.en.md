---
title: 'Circola - Management for Associations and Cultural Spaces'
description: 'Multi-association SaaS for boards of associations and small cultural spaces: members and membership cards, dues, events, volunteer shifts, finances, documents, tasks and agreements in one place, with a member portal, an Android app and an AI guide. In Italian, Spanish and English.'
location: 'Rome, Italy'
tags: ['saas', 'associations', 'member management', 'dues', 'events', 'shifts', 'ai', 'multi-tenant', 'i18n', 'sveltekit', 'expo', 'pwa']
authors:
  - name: 'MisTec'
    role: 'Product and full stack development'
---

## Description

Circola is the shared desk for the board of an association or a small cultural space. It is designed for circoli of Italian origin and small associations run on volunteer time: who has paid, who needs to renew their membership card, who is covering the Saturday shift and how much an event cost, all in one place instead of papers and spreadsheets.

It is multi-association: any board can create its association through public sign-up with email verification, and anyone who sits on several boards can switch between them from the same account. The interface works just as well on a phone as on a computer, and it is available in Italian, Spanish and English.

## Features

### Members and Membership Cards

- Profile for each member with contact details, join date and notes
- Card status at a glance: active, expiring soon, expired or pending payment
- Configurable membership period, renewals and history
- In-app reminders before expiry, with configurable lead time
- Search, filters and CSV export

### Dues and Finances

- Recording payments in cash, bank transfer or card/POS, unpaid dues, payments to verify and exemptions with a reason
- Income and expenses by category, linked to events, dues or other activities
- Balance summary, cash book and exportable reports

### Activities

- Events with venue, date, capacity, organizers, participant list and attendance, along with their income and expenses
- Volunteer shifts with the number of people needed, assignment and a view of uncovered shifts
- Tasks with priority, owner, due date and reminders

### Administration

- Documents (bylaws, minutes, agreements, forms) with categories, tags, preview and review or expiry dates
- Agreements and arrangements with follow-up
- Shared board notes
- Activity log: who changed what and when
- Board users with invitations and access revocation

### Member Portal and Mobile App

- Portal where each member sees their card, dues and details, signing in with email and a code, no password
- Data correction requests that reach the board as notifications
- Android app with push notifications

### AI Guide

- Assistant that explains the screen the user is on and highlights the right button
- It only explains, never modifies data; enabled per association
- Voice questions and answers read aloud
- Sensitive data (emails, phone numbers, IBANs, tax codes) is replaced before the query is sent to the model

### Platform

- Operator panel to manage associations, users, sign-up and security
- Free plan with member and storage limits per association
- Help center with guides and short videos, and a release notes page per version

## Tech Stack

- **SvelteKit 2 + Svelte 5** on **Bun**, with daisyUI 5 and Tailwind 4
- **MikroORM + PostgreSQL**, multi-tenant per association
- **Paraglide** for i18n in Italian, Spanish and English
- **Expo / React Native** for the Android app, with a typed API client
- Background jobs for reminders and notifications
- **DeepSeek** for the AI guide
- Installable PWA, light and dark themes
- Production on a VPS with **Docker Compose**, Cloudflare tunnel, automatic migrations and daily backups

## Differentiators

- Everything in one place and linked: a payment leads to the member, and the member to their events and shifts
- Simple for a volunteer who logs in once a week, without the weight of an ERP
- Multilingual by design, for associations of Italian origin
- Passwordless member portal and mobile app for the board
