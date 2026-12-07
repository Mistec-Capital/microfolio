---
title: 'Mi Precio - Comparatore di Prezzi del Supermercato'
description: 'Comparatore di prezzi di supermercati e grossisti di tutta l''Argentina: prezzo per catena e per punto vendita, storico del prezzo, carrelli con il totale per catena, scansione dei codici a barre, avvisi di prezzo e API pubblica.'
location: 'Argentina'
tags: ['comparatore di prezzi', 'supermercati', 'mappe', 'scanner di codici', 'api rest', 'sveltekit', 'postgresql']
authors:
  - name: 'MisTec'
    role: 'Prodotto e sviluppo full stack'
---

## Descrizione

Mi Precio risponde a una domanda semplice: dove costa meno, prima di andare al supermercato? Raccoglie i prezzi di supermercati e grossisti punto vendita per punto vendita, in tutto il Paese. Cerchi un prodotto e vedi quanto costa in ogni catena e in ogni punto vendita vicino.

I prezzi si aggiornano da soli ogni giorno.

## Funzionalità

### Ricerca e Scheda Prodotto

- Ricerca per nome o per codice a barre (EAN), anche scansionandolo con la fotocamera del telefono
- Prezzo per catena e per punto vendita, con i punti vendita più convenienti della tua zona ("vicino a me" o per provincia e località)
- Prezzi al dettaglio e all'ingrosso separati
- Andamento del prezzo nel tempo

### Carrelli

- Liste di ciò che compri sempre, con il totale in ogni catena dalla più economica alla più cara
- Ripartizione della spesa tra più supermercati, con quanto risparmi rispetto a comprare tutto in uno solo

### Punti Vendita e Riferimenti

- Elenco dei punti vendita con mappa e ricerca dei prodotti in ciascuno
- Frutta e verdura con un prezzo medio mensile di riferimento

### Avvisi

- Monitoraggio dei prodotti con prezzo obiettivo
- Riepilogo giornaliero degli avvisi dopo ogni caricamento dei prezzi, con campanella e preferenze di notifica

### API Pubblica

- API REST v1 con chiavi personali e documentazione OpenAPI
- Prodotti, prezzi, punti vendita, carrelli e avvisi, con limite di chiamate per chiave

### Caricamento dei Dati

- Caricamento giornaliero automatico dei prezzi e caricamento manuale da riga di comando
- Nomi dei prodotti normalizzati con l'IA, con regole di validazione
- Pannello di amministrazione di caricamenti, catene e nomi dei prodotti

## Stack Tecnico

- **SvelteKit** su **Bun**, costruito sul template interno di MisTec (autenticazione, permessi, amministrazione e lavori in background)
- **PostgreSQL** + **MikroORM** in un monorepo a livelli (dominio, infrastruttura e applicazione)
- **Leaflet** per le mappe, **Chart.js** per lo storico dei prezzi e **zxing-wasm** per la scansione dei codici a barre
- PWA installabile sul telefono
- Deployment con **Docker**

## Punti di Forza

- Prezzi di ogni punto vendita, non una media della catena
- Copertura nazionale con prezzi aggiornati ogni giorno
- Carrelli che indicano dove conviene comprare ogni cosa
- API aperta perché altri servizi possano usare gli stessi dati
