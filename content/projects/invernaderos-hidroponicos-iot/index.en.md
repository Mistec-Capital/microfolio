---
title: 'Ykarai IoT - Hydroponic Greenhouse Management'
description: 'Ykarai IoT monitors and automates hydroponic greenhouses: ESP32 stations with EC and flow sensors, light and pump relays on local time, a web dashboard with live readings, alerts by crop stage, batches and harvests.'
location: 'Posadas, Misiones, Argentina'
tags: ['IoT', 'hydroponics', 'greenhouses', 'ESP32', 'firmware', 'sensors', 'automation', 'SvelteKit', 'agriculture']
authors:
  - name: 'MisTec'
    role: 'Development and architecture'
---

## Description

Ykarai IoT is a platform for monitoring and automating hydroponic greenhouses. It combines in-house hardware in the greenhouse (ESP32 stations with sensors and relays) with a web dashboard that shows live readings, controls lighting and irrigation, triggers alerts and records every crop batch through to harvest.

The greenhouse equipment keeps working even if the network goes down: schedules live on the device itself, and readings are stored to be sent once the connection is back.

## Hardware and Firmware

Each station is an **ESP32** running in-house firmware:

- **Light and pump relays** (solid state) with safe startup: no relay turns on during boot
- **Conductivity (EC) sensor** over a 4-20 mA loop, with disconnected-sensor detection
- Optional **YF-S201 flow meter** to measure water flow in L/min
- **Local time** via NTP, with an optional DS3231 clock as backup
- Three modes per channel: **scheduled** by time slots or cycles (e.g. 15 min on / 30 off), **manual** from the app, and **emergency** if the device has no valid time
- Schedules stored in flash memory: they keep running without a connection
- Buffer of readings and events for network outages, resent without duplicates on reconnection
- Watchdog, automatic WiFi reconnection and TLS with certificate validation

## Protocol

The device talks to the server over **HTTPS** and authenticates with its own token:

- **Sync every 5 seconds**: reports relay status and receives new commands and schedules. Commands are identified so they are never executed twice
- **Readings ingestion** in batches every 60 seconds
- EC is sent as raw voltage and the server converts it using the channel's calibration, editable from the dashboard without reflashing the device

## Web Dashboard

- Greenhouse **dashboard** with open alerts and a harvest summary
- **Physical structure**: greenhouses, zones and growing lines (NFT, drip, ebb and flow)
- **Stations**: 24 h, 7-day and 30-day charts, live readings, sensor channels, actuators with manual control and a schedule editor
- **Crop catalog** with recipes per stage and target ranges per variable
- **Crop batches**: phenological stages, harvest records and totals
- Warning and critical **alerts**: during an active batch, the recipe's stage ranges replace the station's, and the critical limit stays as a safeguard
- Device health alerts: unresponsive device, EC sensor with no signal
- Push and in-app notifications
- Users with 2FA, permissions and auditing of actions and errors

Beyond EC and flow, the data model already covers pH, air and solution temperature, humidity, PAR light, CO2, dissolved oxygen, ORP and water level.

## Tech Stack

- **Firmware**: ESP32 (Arduino core 3.x / ESP-IDF 5), FreeRTOS, ArduinoJson, RTClib; scheduling logic with tests shared between C++ and TypeScript
- **Application**: SvelteKit + Svelte 5 on **Bun**, with live readings via Server-Sent Events
- **MikroORM 7 + PostgreSQL**, with hourly aggregation of readings
- **graphile-worker** for jobs, notifications and aggregations
- **Deployment** with Docker Compose on our own server, secure tunnel, database backups and CI

## Differentiators

- Hardware, firmware and platform developed end to end
- Autonomous operation during network outages, without losing readings or events
- Alerts that adapt to the crop stage
- Sensor calibration from the dashboard, without touching the device
- Full traceability of each batch, from sowing to harvest
