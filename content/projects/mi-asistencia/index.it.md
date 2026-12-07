---
title: 'MiAsistencia - Gestione Presenze e Turni'
description: 'Piattaforma di back-office per le risorse umane: griglia dei turni, timbrature da orologio biometrico o chiosco a impronta digitale, rettifiche e report delle ore lavorate per reparto.'
location: 'Posadas, Argentina'
tags: ['risorse umane', 'presenze', 'turni', 'biometria', 'ZKTeco', 'impronta digitale', 'chiosco', 'report', 'audit']
authors:
  - name: 'MisTec'
    role: 'Sviluppo Full Stack'
---

## Descrizione

MiAsistencia è una piattaforma web di back-office che gestisce le presenze del personale di un'azienda a partire da orologi di controllo accessi (biometrici / RFID) e chioschi di timbratura a impronta digitale. I dipendenti sono dati, non utenti: a usare il sistema sono le risorse umane, i supervisori e gli amministratori.

Il ciclo completo: si definiscono reparti e turni, si compone la griglia settimanale di ogni dipendente, le timbrature arrivano dall'orologio o dal chiosco, le rettifiche correggono i minuti indicando un motivo e il report incrocia tutto per calcolare le ore lavorate.

## Funzionalità

### Personale e Reparti

Assunzione e cessazione di dipendenti identificati dal numero di matricola, organizzati per reparti aziendali. Ricerca per nome, documento o matricola, con filtri per reparto e stato.

### Turni e Griglia Settimanale

Fasce orarie riutilizzabili (Mattina, Pomeriggio, Notte) assegnate su una griglia settimanale per dipendente o in blocco per un intero reparto. Supporto completo ai turni notturni che superano la mezzanotte: l'uscita del mattino presto viene attribuita al giorno del turno, non al giorno di calendario. Scorciatoie come "copia lunedì su lun–ven" e "tutto riposo".

### Timbrature

Timbrature di entrata e uscita con origine tracciabile (orologio, chiosco o inserimento manuale). Sincronizzazione delle timbrature dagli orologi biometrici ZKTeco. Vista giornaliera con i totali di entrate, uscite e inserimenti manuali, filtrabile per reparto e tipo.

### Chiosco di Timbratura a Impronta

Schermata di timbratura non presidiata che funziona su qualsiasi macchina della LAN con un lettore DigitalPersona U.are.U 4500. L'acquisizione avviene nel chiosco e il confronto biometrico (SourceAFIS) sul server. Il chiosco accede con un account di servizio dotato di un solo permesso — timbrare — così una macchina compromessa non espone alcun dato del sistema.

### Rettifiche

Rettifiche manuali dei minuti con segno e motivo, riferite a un singolo dipendente (permesso sindacale, straordinari) o a un intero reparto (interruzione di corrente, linea ferma).

### Report Presenze

Incrocia la griglia con le timbrature e le rettifiche per reparto, intervallo di date, turno o singolo dipendente. Calcola ore lavorate, giorni completi, incompleti e di assenza, e minuti rettificati. Esportabile.

### Utenti, Ruoli e Audit

Sistema di ruoli e permessi granulari per gli operatori, con registro di audit di tutte le modifiche al sistema.

## Dettagli Tecnici

- **Frontend/Backend**: SvelteKit in esecuzione su Bun
- **Database**: MikroORM su libSQL, con migrazioni e seeder
- **Date e orari**: API Temporal (Instant / PlainDate / PlainTime) con fuso orario aziendale centralizzato — nessun calcolo manuale dei fusi
- **Biometria**: SDK DigitalPersona per l'acquisizione, matching lato server con SourceAFIS
- **Orologi di accesso**: sincronizzazione delle timbrature con orologi biometrici ZKTeco
- **Email transazionali**: verifica dell'account e recupero della password
- **Deployment**: Docker Compose, installabile on-premise

## Punti di Forza

- Modello di dominio solido per i turni notturni e il calcolo delle ore
- Chiosco biometrico sicuro by design: privilegi minimi per la macchina esposta
- Rettifiche a livello di reparto per eventi che riguardano un'intera linea
- Tracciabilità completa: origine di ogni timbratura e audit delle modifiche
