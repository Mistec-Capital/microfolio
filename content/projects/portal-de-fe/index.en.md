---
title: 'Portal de Fe - Catholic Prayer App'
description: 'A Spanish-language Catholic app for daily prayer and reading: guided rosary, daily readings following the liturgical calendar, the Bible, novenas and saints, plus a parish directory with Mass, confession and adoration times.'
location: 'Posadas, Misiones, Argentina'
tags: ['religion', 'pwa', 'liturgical calendar', 'sveltekit', 'bun', 'postgresql', 'postgis', 'push notifications', 'geolocation']
authors:
  - name: 'MisTec'
    role: 'Full Stack Development'
---

## Description

Portal de Fe is a Spanish-language Catholic app designed to accompany daily prayer. It brings together in one place the rosary, the day's Mass readings, the Bible, novenas, devotions and the calendar of saints, all organized according to the liturgical calendar and Argentina's time zone.

It also works as a parish directory: each community has its own page with schedules, events and announcements, and the faithful can search for churches near their location.

## Features

### Pray

- **Guided Holy Rosary**, bead by bead, with the mysteries for each day
- Angelus, basic prayers, litanies, Stations of the Cross and Liturgy of the Hours
- Novenas and devotions, with a reminder when each novena begins (nine days before the feast)

### Read and learn

- **Daily readings** resolved from an in-house lectionary based on the liturgical day and cycle, with the text taken from the Bible editions included in the app
- Bible browsable by book and chapter
- Calendar of saints with the saint of the day, catechism, definitions and lessons

### Liturgical calendar

- Liturgical seasons, movable feasts, ember days and holy days of obligation calculated for the Argentine calendar
- Automatic reminders: the eve of holy days of obligation, the start of novenas, ember days and Lenten fasting

### Parishes and community

- **Church finder** by proximity
- Public page for each parish with Mass, confession and adoration times, events and announcements
- "Mi Iglesia" panel so each parish can enter and maintain its schedules, events and announcements, with a QR code to share its page
- Community space with prayer requests and virtual candles

## Tech Stack

- **SvelteKit** on **Bun**, installable as a PWA
- **PostgreSQL + PostGIS** for the directory and geographic church search
- **MikroORM** with migrations, in a layered monorepo (domain, infrastructure and application)
- **graphile-worker** for background jobs: emails, push notifications and liturgical reminders
- Web push notifications and live updates via SSE
- Vitest tests for the liturgical date logic, and deployment with Docker

## Differentiators

- In-house, local content: readings and biblical texts resolved within the app, without relying on third-party sites
- Everything organized by the Argentine liturgical calendar, with reminders at the right time
- Brings personal prayer together with parish life: real, nearby schedules in the same app
- In-house architecture on SvelteKit, Postgres and a custom worker, with no paid external services
