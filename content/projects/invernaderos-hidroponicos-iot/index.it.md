---
title: 'Ykarai IoT - Gestione di Serre Idroponiche'
description: 'Ykarai IoT monitora e automatizza serre idroponiche: stazioni ESP32 con sensori di EC e portata, relè per luce e pompa con orario locale, pannello web con letture in tempo reale, allarmi per fase colturale, lotti e raccolti.'
location: 'Posadas, Misiones, Argentina'
tags: ['IoT', 'idroponica', 'serre', 'ESP32', 'firmware', 'sensori', 'automazione', 'SvelteKit', 'agricoltura']
authors:
  - name: 'MisTec'
    role: 'Sviluppo e architettura'
---

## Descrizione

Ykarai IoT è una piattaforma per monitorare e automatizzare serre idroponiche. Unisce hardware proprietario in serra (stazioni ESP32 con sensori e relè) a un pannello web che mostra le letture in tempo reale, controlla luce e irrigazione, genera allarmi e registra ogni lotto di coltivazione fino al raccolto.

L'impianto della serra continua a funzionare anche se cade la rete: gli orari risiedono sul dispositivo stesso e le letture vengono salvate per essere inviate quando torna la connessione.

## Hardware e Firmware

Ogni stazione è un **ESP32** con firmware proprietario:

- **Relè per luce e pompa** (a stato solido) con avvio sicuro: nessun relè si accende durante il boot
- **Sensore di conducibilità (EC)** su anello 4-20 mA, con rilevamento del sensore scollegato
- **Flussimetro YF-S201** opzionale per misurare la portata d'acqua in L/min
- **Ora locale** tramite NTP, con orologio DS3231 opzionale come riserva
- Tre modalità per canale: **programmata** per fasce orarie o cicli (es. 15 min acceso / 30 spento), **manuale** dall'app ed **emergenza** se il dispositivo non ha un'ora valida
- Orari salvati nella memoria flash: continuano a funzionare senza connessione
- Buffer di letture ed eventi per le interruzioni di rete, con reinvio senza duplicati alla riconnessione
- Watchdog, riconnessione WiFi automatica e TLS con validazione dei certificati

## Protocollo

Il dispositivo comunica con il server tramite **HTTPS** e si autentica con un proprio token:

- **Sync ogni 5 secondi**: riporta lo stato dei relè e riceve nuovi comandi e orari. I comandi sono identificati per non essere eseguiti due volte
- **Acquisizione delle letture** in lotti ogni 60 secondi
- L'EC viene inviata come tensione grezza e il server la converte con la calibrazione del canale, modificabile dal pannello senza dover riflashare il dispositivo

## Pannello Web

- **Dashboard** della serra con allarmi aperti e riepilogo dei raccolti
- **Struttura fisica**: serre, zone e linee di coltivazione (NFT, goccia, flusso e riflusso)
- **Stazioni**: grafici a 24 h, 7 e 30 giorni, letture in tempo reale, canali dei sensori, attuatori con controllo manuale ed editor degli orari
- **Catalogo delle colture** con ricette per fase e intervalli obiettivo per variabile
- **Lotti di coltivazione**: fasi fenologiche, registro dei raccolti e totali
- **Allarmi** di avviso e critici: durante un lotto attivo, gli intervalli della fase della ricetta sostituiscono quelli della stazione, e il limite critico resta come salvaguardia
- Allarmi sullo stato del dispositivo: dispositivo che non risponde, sensore EC senza segnale
- Notifiche push e in app
- Utenti con 2FA, permessi e audit di azioni ed errori

Oltre a EC e portata, il modello dati prevede già pH, temperatura dell'aria e della soluzione, umidità, luce PAR, CO2, ossigeno disciolto, ORP e livello dell'acqua.

## Stack Tecnico

- **Firmware**: ESP32 (Arduino core 3.x / ESP-IDF 5), FreeRTOS, ArduinoJson, RTClib; logica degli orari con test condivisi tra C++ e TypeScript
- **Applicazione**: SvelteKit + Svelte 5 su **Bun**, con letture in tempo reale tramite Server-Sent Events
- **MikroORM 7 + PostgreSQL**, con aggregazione oraria delle letture
- **graphile-worker** per job, notifiche e aggregazioni
- **Deploy** con Docker Compose su server proprio, tunnel sicuro, backup del database e CI

## Punti di Forza

- Hardware, firmware e piattaforma sviluppati da cima a fondo
- Funzionamento autonomo durante le interruzioni di rete, senza perdere letture né eventi
- Allarmi che si adattano alla fase colturale
- Calibrazione dei sensori dal pannello, senza toccare il dispositivo
- Tracciabilità completa di ogni lotto, dalla semina al raccolto
