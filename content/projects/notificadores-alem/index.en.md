---
title: 'Notificadores Alem - Field Debt Notification'
description: 'A system for the municipality of Leandro N. Alem to notify account holders with outstanding debt: the office builds and assigns street-by-street routes, and process servers cover their area with an Android app that works without internet.'
location: 'Leandro N. Alem, Misiones, Argentina'
tags: ['government', 'municipality', 'android', 'offline-first', 'routing', 'openstreetmap', 'geocoding', 'python', 'leaflet']
authors:
  - name: 'MisTec'
    role: 'Development and deployment'
---

## Description

Notificadores Alem is a system for organizing door-to-door notification of account holders with outstanding debt in the municipality of Leandro N. Alem. It replaces paper spreadsheets with a complete workflow: the office loads the list, builds the routes and tracks progress live, and each process server carries their route on their phone, even in areas with no signal.

The system has three parts: an office web page, an Android field app and a server that stores the list, the routes and the visit log.

## Features

### Office

- Loading the list of account holders from CSV, preserving what has already been recorded
- Automatic route building based on number of process servers, maximum distance and filters, with routes calculated over the street network
- Assignment of each route to a process server and publishing to their phones
- Printable route sheet with addresses, kilometers and estimated time
- Live progress per process server and export of the visit log
- Registration of process servers and generation of their access codes

### Field App

- Downloads the route and map when logging in with a 4-letter code
- Works without internet: the municipality's street map is included and tiles are cached
- Next visit and a "Get directions" button that opens Google Maps navigation
- Each visit is recorded as notified or not notified, with a reason
- Correction of account holder data and of the actual location using GPS
- With no assigned route, the process server builds their own from their position, without repeating addresses already notified or assigned to others
- Automatic sync when signal returns, with a pending-changes indicator

## Technical Details

- **In-house geocoding** of addresses against the municipality's OpenStreetMap data, with no paid services
- **Street routing** with Dijkstra over the road network and route optimization (2-opt)
- **Python server** using only the standard library and SQLite, with a full change history for auditing
- Lightweight **Android app** with a WebView over the same web interface, installable from a download link
- Maps with **Leaflet**
- Deployed with Docker behind a Cloudflare tunnel, with no exposed ports, access restricted to Argentina and blocking of failed access attempts

## Benefits

- Balanced, short routes instead of manual assignments
- Fieldwork that does not depend on connectivity
- Real-time progress tracking from the office
- A traceable record of every visit and every data correction
- Addresses and locations that improve with every round
