---
title: 'Leidos - BookMarket'
description: 'Marketplace per la compravendita di libri usati con punti di ritiro, portafoglio virtuale integrato e pagamenti online.'
location: 'Posadas, Misiones, Argentina'
tags: ['marketplace', 'e-commerce', 'libri', 'economia circolare', 'punti di ritiro', 'portafoglio', 'MercadoPago', 'cultura']
authors:
  - name: 'MisTec'
    role: 'Sviluppo Full Stack'
---

## Panoramica

Leidos è un marketplace per la compravendita di libri usati che unisce la comodità del commercio elettronico alla fiducia delle librerie fisiche. I venditori pubblicano i loro libri e gli acquirenti li prenotano online per ritirarli in uno dei punti di ritiro del sistema, che verificano lo stato di ogni copia prima della consegna. La piattaforma include un portafoglio virtuale con saldo bloccato e disponibile, pagamenti integrati tramite MercadoPago e un pannello di amministrazione completo per librerie e amministratori.

## Funzionalità per gli Acquirenti

- Ricerca avanzata per titolo, autore, genere e prezzo
- Prenotazione nei punti di ritiro vicini
- Pagamenti integrati: MercadoPago, portafoglio virtuale e contanti
- Tracciamento degli ordini in tempo reale
- Notifiche sullo stato degli ordini
- Carrello e processo di checkout
- Codice di ritiro univoco

## Funzionalità per i Venditori

- Pubblicazione di libri con foto e descrizione
- Gestione delle scorte per punto di ritiro
- Pannello vendite con storico completo
- Conferma di ordini e ritiri
- Profilo pubblico del venditore
- Notifica automatica delle vendite

## Sistema dei Punti di Ritiro

- Punti fisici configurabili come punti di ritiro
- Verifica dello stato dei libri prima della consegna
- Validazione dei codici di ritiro
- Inventario distribuito per punto di ritiro
- Geolocalizzazione dei punti di ritiro vicini

## Dettagli Tecnici

- SvelteKit 2 + Svelte 5 con Runes nel frontend
- TypeScript end-to-end
- Tailwind CSS 4 + DaisyUI
- PostgreSQL 18 + PostGIS per i dati geospaziali
- MikroORM 6 per l'accesso ai dati
- Minio (compatibile S3) per l'archiviazione delle immagini
- Graphile Worker per i job in background
- MercadoPago SDK per i pagamenti online
- Notifiche push in tempo reale

## Impatto Sociale e Culturale

Leidos democratizza l'accesso ai libri usati e restituisce centralità alle librerie fisiche:

- **Democratizza** l'accesso alla cultura con prezzi accessibili
- **Rafforza** le librerie indipendenti con un nuovo canale digitale
- **Promuove** l'economia circolare e la seconda vita dei libri
- **Riduce** lo spreco culturale e ambientale
- **Collega** la comunità dei lettori ai punti di ritiro locali
