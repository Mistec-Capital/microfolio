---
title: 'Portal de Fe - App Cattolica di Preghiera'
description: 'App cattolica in spagnolo per pregare e leggere ogni giorno: rosario guidato, letture del giorno secondo il calendario liturgico, Bibbia, novene e santi, più un elenco di parrocchie con gli orari di messa, confessione e adorazione.'
location: 'Posadas, Misiones, Argentina'
tags: ['religione', 'pwa', 'calendario liturgico', 'sveltekit', 'bun', 'postgresql', 'postgis', 'notifiche push', 'geolocalizzazione']
authors:
  - name: 'MisTec'
    role: 'Sviluppo Full Stack'
---

## Descrizione

Portal de Fe è un'applicazione cattolica in spagnolo pensata per accompagnare la preghiera quotidiana. Riunisce in un unico posto il rosario, le letture della messa del giorno, la Bibbia, novene, devozioni e il santorale, tutto ordinato secondo il calendario liturgico e il fuso orario dell'Argentina.

Funziona inoltre come elenco di parrocchie: ogni comunità ha la propria pagina con orari, eventi e avvisi, e i fedeli possono cercare le chiese vicine alla loro posizione.

## Funzionalità

### Pregare

- **Santo Rosario guidato**, grano per grano, con i misteri previsti per ogni giorno
- Angelus, preghiere di base, litanie, Via Crucis e Liturgia delle Ore
- Novene e devozioni, con avviso all'inizio di ogni novena (nove giorni prima della festa)

### Leggere e imparare

- **Letture del giorno** ricavate da un lezionario proprio a partire dal giorno liturgico e dal ciclo, con il testo tratto dalle edizioni della Bibbia incluse nell'app
- Bibbia consultabile per libro e capitolo
- Santorale con il santo del giorno, catechismo, definizioni e lezioni

### Calendario liturgico

- Tempi liturgici, feste mobili, tempora e giorni di precetto calcolati per il calendario argentino
- Promemoria automatici: vigilia dei giorni di precetto, inizio delle novene, tempora e digiuno quaresimale

### Parrocchie e comunità

- **Ricerca di chiese** per vicinanza
- Pagina pubblica di ogni parrocchia con orari di messa, confessione e adorazione, eventi e avvisi
- Pannello "Mi Iglesia" con cui ogni parrocchia inserisce e aggiorna orari, eventi e avvisi, con codice QR per diffondere la propria pagina
- Spazio di comunità con richieste di preghiera e candele virtuali

## Stack Tecnico

- **SvelteKit** su **Bun**, installabile come PWA
- **PostgreSQL + PostGIS** per l'elenco e la ricerca geografica delle chiese
- **MikroORM** con migrazioni, in un monorepo a livelli (dominio, infrastruttura e applicazione)
- **graphile-worker** per i job in background: email, notifiche push e promemoria liturgici
- Notifiche web push e in tempo reale tramite SSE
- Test con Vitest sulla logica delle date liturgiche, e deployment con Docker

## Punti di Forza

- Contenuti propri e locali: letture e testi biblici ricavati all'interno dell'app, senza dipendere da siti di terzi
- Tutto ordinato secondo il calendario liturgico argentino, con avvisi al momento giusto
- Unisce la preghiera personale alla vita della parrocchia: orari reali e vicini nella stessa app
- Architettura in-house su SvelteKit, Postgres e un worker proprio, senza servizi esterni a pagamento
