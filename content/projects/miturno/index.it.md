---
title: 'MiTurno - Appuntamenti e Prenotazioni Online'
description: 'Sistema di prenotazioni multi-attività per campi sportivi, servizi per animali e altri settori: ricerca delle sedi su mappa, prenotazione online in più passaggi, caparre con MercadoPago, prenotazioni ricorrenti, tornei con calendario delle partite e pannello di amministrazione per attività.'
location: 'Posadas, Misiones, Argentina'
tags: ['appuntamenti', 'prenotazioni', 'campi sportivi', 'tornei', 'mercadopago', 'sveltekit', 'postgis', 'multi-attività', 'saas']
authors:
  - name: 'MisTec'
    role: 'Sviluppo Full Stack'
---

## Descrizione

MiTurno è una piattaforma di appuntamenti e prenotazioni online per più attività contemporaneamente: campi sportivi, servizi per animali e qualsiasi settore che lavori con un'agenda. Ogni attività ha le sue sedi, risorse e servizi; il pubblico trova la sede più vicina, sceglie l'orario e conferma la prenotazione pagando una caparra.

Sulla base delle prenotazioni è stato aggiunto un modulo di **tornei** per club e organizzatori, con iscrizione, incasso e composizione del calendario delle partite.

## Prenotazione Online

- **Ricerca per vicinanza e categoria**, con mappa delle sedi
- **Procedura guidata di prenotazione in più passaggi**: servizio, risorsa, data e orario, dati e pagamento
- Tabellone degli orari per campo per vedere la disponibilità a colpo d'occhio
- **Caparra con MercadoPago** (Checkout Pro), visibile prima di confermare
- Schermate di conferma o di errore al ritorno dal pagamento
- Le caparre non pagate scadono da sole e liberano l'orario

## Pannello dell'Attività

- Dashboard in tempo reale e calendario delle prenotazioni
- **Prenotazioni ricorrenti** (es. campo fisso settimanale), generate automaticamente
- Sedi, gruppi di risorse e prestazioni con durata e prezzo
- Team con ruoli e inviti via email
- Passaggio rapido tra attività per chi ne gestisce più di una
- Collegamento dell'account MercadoPago di ogni attività tramite OAuth
- Report, notifiche e audit

## Tornei

- Creazione di tornei di calcio e padel con sport, modalità e categoria
- Pagina pubblica del torneo e ricerca dei tornei su mappa
- Profilo dell'organizzatore e configurazione degli incassi
- Composizione di gironi e calendario, con orari e campi assegnati manualmente o automaticamente
- Regole delle partite e formato dei gironi configurabili

## Stack Tecnico

- **SvelteKit + Svelte 5** con remote functions, su **Bun**
- **MikroORM 7 + PostgreSQL/PostGIS**: ricerca geografica delle sedi e vincolo nel database che impedisce prenotazioni sovrapposte
- **graphile-worker** per i job: scadenza delle caparre e generazione delle prenotazioni ricorrenti
- **MercadoPago** Checkout Pro + OAuth marketplace, con webhook firmato
- **Tailwind CSS 4 + daisyUI 5**
- Monorepo con pacchetti di dominio, applicazione e infrastruttura; deployment con **Docker**

## Punti di Forza

- Multi-attività e multi-sede da un'unica piattaforma
- Prenotazione pubblica con caparra online, senza intervento dell'attività
- Prenotazioni sovrapposte impossibili by design, garantito nel database
- Tornei integrati nella stessa agenda dei campi
- Incassi diretti sull'account MercadoPago di ogni attività
