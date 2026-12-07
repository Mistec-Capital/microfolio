---
title: 'Hydroponic Greenhouse - Management Game'
description: 'A hydroponic greenhouse management game made in Godot 4: you sow, control the water''s pH, EC and temperature, protect your crops from pests and the weather, sell at the market and to customers in the city, hire helpers and try not to go broke. In Spanish, English and Italian.'
location: 'Posadas, Misiones, Argentina'
tags: ['video game', 'simulation', 'management', 'hydroponics', 'Godot', 'GDScript', 'i18n']
authors:
  - name: 'MisTec'
    role: 'Design and development'
---

## Description

Hydroponic Greenhouse is a management game that puts the player in charge of a hydroponic greenhouse. You sow, control the water's pH, conductivity (EC) and temperature, protect your crops from pests and the weather, harvest and sell. You have to pay each week's expenses and avoid going broke: if you supply 80 % of the city for 91 days in a row, you win.

It grows out of the same know-how behind **Ykarai IoT**, our platform for real greenhouses: crops take their real growing times, and the pH, EC and temperature ranges are those of actual hydroponics.

## How to Play

### The Plot

- View of the plot with outdoor, covered and indoor areas, a storehouse and a seedbed
- Hydroponic systems of different types (NFT, deep water culture, substrate with drip irrigation) and sizes
- Tap a system and a bubble pops up to measure, correct with one tap and inspect
- You watch the day go by: plants grow and the sun crosses the plot

### Weather and Care

- Day-by-day forecast, frosts, storms and power outages
- Weather station per area with history, better forecasts and fungus warnings
- Climate control under cover, solar panels and batteries
- Pests to inspect and treat

### Business

- Sales at the central market or to customers in the city with weekly deliveries
- Helpers with their own hours and per-system routines: measure and correct, harvest, resow, inspect and treat
- 12-week cash flow projection and "Is it worth it…", which simulates a purchase over a year
- Courses and certifications with audits that open up city supply lines or earn better prices

## Tech Stack

- **Godot 4** with **GDScript**
- Simulation separated from the interface, with automated tests (GdUnit4) and long games played by bots
- Translations with gettext: Spanish, English and Italian, switchable mid-game

## Differentiators

- Real agronomy: crop times and nutrient ranges from actual hydroponics
- Deep management without spreadsheets: everything is done by tapping the plot
- Balance verified with games simulated by bots
