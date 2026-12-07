---
title: 'CAPTADE - Sports Talent Identification System'
description: 'Educational assessment platform with physical tests and psychological evaluations to identify and track sports talent in schools, with an offline app for field work.'
location: 'Posadas, Misiones, Argentina'
tags: ['educational assessment', 'sports', 'sports talent', 'government', 'offline-first', 'mobile', 'PDF']
authors:
  - name: 'MisTec'
    role: 'Development and architecture'
---

## Overview

CAPTADE is an educational assessment system for managing schools, students and assessment sessions with two parallel flows: physical tests (performance measurements) and psychological evaluations. It includes distinct roles (admin, supervisor, evaluator) with granular permissions, statistical dashboards, results export and PDF report generation. It also has an offline mobile app that lets evaluators take measurements in the field without a connection and sync the data to the server once they are back online.

## Origin

CAPTADE is the evolution of the Sports Talent Identification System we developed in 2023 for the Ministry of Sports of Misiones: a web and mobile platform that physical education teachers used to assess the physical performance of students in provincial schools and generate reports based on the ministry's benchmark scales. The current version adds psychological evaluation, granular roles and permissions, and an offline-first app for field work.

## Main Features

- Comprehensive management of schools, students and assessment sessions
- Physical test flow with performance measurements
- Parallel psychological evaluation flow
- Distinct roles: admin, supervisor and evaluator
- Granular permissions per institution and per session
- Statistical dashboards by school, area and discipline
- Results export in multiple formats
- Automatic PDF report generation
- Offline-first mobile app for field assessment
- Automatic sync when connectivity is restored

## Technical Details

- Administrative web platform with roles and permissions
- Offline-first mobile app with local persistence
- Sync engine with conflict resolution
- Relational database with full auditing
- Server-side PDF generation with ministry benchmark scales
- Reactive dashboards with real-time aggregations
- Versioned REST API with role-based authentication

## Benefits

- Comprehensive assessment: physical and psychological dimensions
- Field work without depending on connectivity
- Early identification of sports talent at the provincial level
- Full institutional traceability of every assessment
- Significant reduction in manual data entry time
- Reports ready for technical and ministerial review
