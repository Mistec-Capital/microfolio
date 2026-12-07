---
title: 'Notificadores Alem - Notifica dei Debiti sul Territorio'
description: 'Sistema con cui il comune di Leandro N. Alem notifica i titolari con debiti: l''ufficio crea e assegna percorsi strada per strada, e i messi notificatori percorrono la propria zona con un''app Android che funziona senza internet.'
location: 'Leandro N. Alem, Misiones, Argentina'
tags: ['pubblica amministrazione', 'comune', 'android', 'offline-first', 'routing', 'openstreetmap', 'geocodifica', 'python', 'leaflet']
authors:
  - name: 'MisTec'
    role: 'Sviluppo e deployment'
---

## Descrizione

Notificadores Alem è un sistema per organizzare la notifica a domicilio ai titolari con debiti nel comune di Leandro N. Alem. Sostituisce i moduli cartacei con un flusso completo: l'ufficio carica l'elenco, crea i percorsi e segue l'avanzamento in tempo reale, e ogni messo notificatore porta il proprio percorso sul cellulare, anche nelle zone senza segnale.

Il sistema ha tre parti: una pagina web per l'ufficio, un'app sul campo per Android e un server che conserva l'elenco, i percorsi e il registro delle visite.

## Funzionalità

### Ufficio

- Caricamento dell'elenco dei titolari da CSV, mantenendo quanto già registrato
- Creazione automatica dei percorsi in base al numero di messi, alla distanza massima e ai filtri, con tragitti calcolati sulla rete stradale
- Assegnazione di ogni percorso a un messo e pubblicazione sui cellulari
- Foglio di percorso stampabile con indirizzi, chilometri e tempo stimato
- Avanzamento in tempo reale per messo ed esportazione del registro delle visite
- Registrazione dei messi e generazione dei loro codici di accesso

### App sul Campo

- Download del percorso e della mappa all'accesso con un codice di 4 lettere
- Funziona senza internet: mappa stradale del comune inclusa e tile salvate
- Prossima visita e pulsante "Come arrivare" che apre la navigazione di Google Maps
- Registrazione di ogni visita come notificata o non notificata, con motivazione
- Correzione dei dati del titolare e della posizione reale tramite GPS
- Se non ha un percorso assegnato, il messo crea il proprio a partire dalla sua posizione, senza ripetere indirizzi già notificati o assegnati ad altri
- Sincronizzazione automatica al ritorno del segnale, con indicatore delle modifiche in sospeso

## Dettagli Tecnici

- **Geocodifica proprietaria** degli indirizzi sui dati OpenStreetMap del comune, senza servizi a pagamento
- **Routing stradale** con Dijkstra sulla rete viaria e ottimizzazione dei percorsi (2-opt)
- **Server in Python** con la sola libreria standard e SQLite, con cronologia completa delle modifiche per l'audit
- **App Android** leggera con WebView sulla stessa interfaccia web, installabile da un link di download
- Mappe con **Leaflet**
- Deployment con Docker dietro un tunnel Cloudflare, senza porte esposte, con accesso limitato all'Argentina e blocco dei tentativi di accesso falliti

## Vantaggi

- Percorsi equilibrati e brevi invece di ripartizioni manuali
- Lavoro sul campo senza dipendere dalla connettività
- Monitoraggio dell'avanzamento in tempo reale dall'ufficio
- Registro tracciabile di ogni visita e di ogni correzione dei dati
- Indirizzi e posizioni che migliorano a ogni giro
