---
title: 'Gou - Piattaforma di Mobilità e Delivery'
description: 'Piattaforma white-label di ride-hailing e delivery: app per passeggero e conducente, pannello di amministrazione, dispatch in tempo reale, calcolo dei percorsi, pagamenti con MercadoPago e prezzi per zona e regole. Monorepo Nx con frontend Flutter e API Node.'
location: 'Buenos Aires, Argentina'
tags: ['mobilità', 'ride-hailing', 'delivery', 'flutter', 'GraphQL', 'tempo reale', 'MercadoPago', 'geolocalizzazione', 'white-label']
authors:
  - name: 'MisTec'
    role: 'Sviluppo Full Stack'
---

## Descrizione

Gou è una piattaforma di mobilità e delivery in stile ride-hailing realizzata su una base white-label. Mette in contatto passeggeri e conducenti in tempo reale, calcola tariffe e percorsi, gestisce i pagamenti e permette a un amministratore di controllare prezzi, zone e operazioni senza toccare il codice.

Il sistema è organizzato come un ecosistema multi-ruolo con interfacce dedicate per passeggero, conducente e amministrazione, su un backend condiviso in un monorepo.

## Applicazioni

### App Passeggero

Richiesta di corse con stima della tariffa e del tempo di arrivo prima della conferma, monitoraggio in diretta del conducente, chat in-app, metodi di pagamento (contanti, portafoglio e MercadoPago), codici promozionali e valutazioni a fine corsa.

### App Conducente

Ricezione delle offerte di corsa in tempo reale, navigazione e percorsi ottimizzati, stato di disponibilità, storico di corse e guadagni, e gestione del portafoglio. Ottimizzata per l'uso in movimento.

### Pannello di Amministrazione

Controllo totale dell'operatività: utenti, conducenti, corse, zone e configurazione. Personalizzazione senza codice di brand, struttura tariffaria e aree di servizio con geofence.

## Funzionalità

### Tempo Reale e Dispatch

- Monitoraggio in diretta via WebSocket per conducenti e passeggeri
- Stima automatica di tariffa ed ETA prima della conferma
- Modello di dispatch in broadcast ai conducenti disponibili
- Geofence per la configurazione e la disponibilità per zona
- Calcolo e ottimizzazione dei percorsi (OSRM)

### Prezzi Basati su Regole

Ogni "servizio" (Economico, Comfort, XL, ecc.) definisce quali tipi di corsa copre, in quali regioni si applica e come si calcola il prezzo. Moltiplicatori configurabili e cumulabili:

- Per fascia oraria
- Per distanza (scaglioni in metri)
- Per giorno della settimana
- Per intervallo di date (es. festivi)
- Moltiplicatore per flotta/zona di partenza

Prezzi prevedibili e configurabili, definiti da regole fisse (senza surge pricing reattivo).

### Pagamenti e Promozioni

- Contanti, portafoglio e carta
- Integrazione con MercadoPago per la ricarica del portafoglio (top-up tramite Checkout API)
- Codici promozionali e gift card

### Comunicazione

- Chat in-app tra conducente e passeggero
- Notifiche push su stato della corsa, pagamenti e novità
- OTP via SMS (AWS)

## Stack Tecnico

- **Monorepo Nx** con frontend e API in un unico repository
- **Flutter** per le app passeggero e conducente e per il pannello di amministrazione (web/mobile)
- **API Node.js** separate per ruolo (rider, driver, admin) e servizio per i gateway di pagamento
- **GraphQL** come livello API
- **OSRM** per il calcolo di percorsi e distanze
- **Firebase** per le notifiche, **AWS** per gli SMS
- **Docker** per il deploy del backend

## Punti di Forza

- White-label: brand, colori, nomi delle app e tariffe configurabili senza codice
- Multi-ruolo con app native indipendenti su un backend unificato
- Tempo reale end-to-end (dispatch, tracking e chat)
- Prezzi flessibili basati su regole (orario, distanza, giorno, data e zona)
- Pagamenti locali integrati con MercadoPago
