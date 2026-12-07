---
title: 'MiClinica - Medical Records and Quotes'
description: 'Modular software installable in clinics and medical practices: electronic health records, pediatric auxological diagnosis and a quote builder with PDF export. A modern, multi-user reimplementation of the REP and DAx systems.'
location: 'Posadas, Argentina'
tags: ['healthcare', 'pediatrics', 'medical records', 'quotes', 'auxology', 'on-premise', 'installable']
authors:
  - name: 'MisTec'
    role: 'Full Stack Development'
---

## Description

MiClinica is modular software installable on-premise in clinics and medical practices. It unifies electronic health records, pediatric auxological diagnosis and a quote builder in a single multi-user application that runs inside the clinic's network.

It reimplements the legacy REP and DAx systems in a modern web architecture.

## Modules

### Medical Records

Management of patients, practitioners and visits. Medical history, reasons for visit, current illness, ICD-10 diagnosis, complementary studies with attachments, treatments with a drug formulary (13,000+ products) and specialist referrals.

### Physical Examination

Vital signs and anthropometry with automatic calculation of percentiles and Z-scores according to WHO. Weight, height, BMI and head circumference, with prematurity correction.

### Auxological Diagnosis (DAx)

Longitudinal growth monitoring. Calculations of Mid-Parental Height, Ponderal Index, McLaren, Height Velocity (Tanner-Whitehouse), Adult Height Prediction and Parental Target. Support for WHO, NCHS, SAP, CLAP, Sardá and Fundacredesa references.

### Growth Charts

11 interactive curves (Weight/Age, Height/Age, BMI, CLAP, Sardá, Height Velocity, etc.) with the patient's data point plotted over percentiles. Exportable as an image or for printing.

### Quotes

The system's core module. Fast generation of quotes from preloaded procedures, linked to patients and exportable as PDF.

- CRUD of procedures/products with code, price and status
- Items with quantity, price, notes and dental location (tooth, surface, sector)
- Percentage or fixed discounts
- PDF export with logo, clinic details and signature
- Per-patient history with search, filters, duplication and editing of drafts

### Reports and Export

PDF reports of visits, physical examinations and referrals, filterable by date. Grids exportable to CSV/TXT with neonatal and checkup data.

### Settings

Per-clinic customization: drug formulary, custom diagnoses, alternative references to ICD-10, business details and PDF branding.

## Key Strengths

- Modular: each clinic enables the modules it needs
- On-premise installation: data and backups stay inside the clinic
- Multi-user and collaborative within the local network
- Automatic auxological calculations according to international standards
- Quote builder integrated with the patient's medical record
