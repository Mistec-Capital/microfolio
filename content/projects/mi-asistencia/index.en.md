---
title: 'MiAsistencia - Attendance and Shift Management'
description: 'Back-office platform for HR: shift grid, clock-ins from biometric time clocks or fingerprint kiosks, adjustments and a report of hours worked by department.'
location: 'Posadas, Argentina'
tags: ['human resources', 'attendance', 'shifts', 'biometrics', 'ZKTeco', 'fingerprint', 'kiosk', 'reports', 'audit']
authors:
  - name: 'MisTec'
    role: 'Full Stack Development'
---

## Description

MiAsistencia is a back-office web platform that manages a company's staff attendance using access control clocks (biometric / RFID) and fingerprint clock-in kiosks. Employees are data, not users: the system is operated by HR, supervisors and administrators.

The full cycle: departments and shifts are defined, each employee's weekly grid is built, clock-ins arrive from the time clock or the kiosk, adjustments change minutes with a stated reason, and the report cross-references everything to calculate hours worked.

## Features

### Staff and Departments

Hiring and termination of employees identified by employee number, organized by company department. Search by name, ID document or employee number, with filters by department and status.

### Shifts and Weekly Grid

Reusable time windows (Morning, Afternoon, Night) assigned on a weekly grid per employee or in bulk for an entire department. Full support for night shifts that cross midnight: the early-morning clock-out is attributed to the shift's day, not the calendar day. Shortcuts such as "copy Monday to Mon–Fri" and "all days off".

### Clock-ins

Entry and exit punches with a traceable source (time clock, kiosk or manual entry). Synchronization of punches from ZKTeco biometric clocks. Daily view with totals of entries, exits and manual entries, filterable by department and type.

### Fingerprint Clock-in Kiosk

Unattended clock-in screen that runs on any machine on the LAN with a DigitalPersona U.are.U 4500 reader. Capture happens at the kiosk and biometric matching (SourceAFIS) on the server. The kiosk signs in with a service account that has a single permission — clocking in — so a compromised machine exposes no system data.

### Adjustments

Manual minute adjustments with sign and reason, scoped to an employee (union leave, overtime) or to an entire department (power outage, stopped line).

### Attendance Report

Cross-references the grid against clock-ins and adjustments by department, date range, shift or individual employee. Calculates hours worked, complete, incomplete and absent days, and adjusted minutes. Exportable.

### Users, Roles and Audit

Granular roles and permissions system for operators, with an audit log of every change in the system.

## Technical Details

- **Frontend/Backend**: SvelteKit running on Bun
- **Database**: MikroORM on libSQL, with migrations and seeders
- **Dates and times**: Temporal API (Instant / PlainDate / PlainTime) with a centralized company time zone — no manual time zone arithmetic
- **Biometrics**: DigitalPersona SDK for capture, server-side matching with SourceAFIS
- **Access clocks**: punch synchronization with ZKTeco biometric clocks
- **Transactional emails**: account verification and password recovery
- **Deployment**: Docker Compose, installable on-premise

## Key Strengths

- Robust domain model for night shifts and hour calculation
- Biometric kiosk secure by design: least privilege for the exposed machine
- Department-wide adjustments for events that affect an entire line
- Full traceability: source of every clock-in and audit of changes
