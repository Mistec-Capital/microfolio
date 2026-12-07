---
title: 'Mi Country - Gestione di Country Club e Quartieri Residenziali Chiusi'
description: 'Piattaforma di gestione per country club, quartieri residenziali chiusi e club: portale del socio, fatturazione mensile con interessi e piani di rientro, pagamenti online (MercadoPago e Getnet), addebito automatico, ricevute di bonifico verificate con l''IA, prenotazione delle aree comuni, portineria, cancelli remoti e telecamere in diretta. Installabile come PWA.'
location: 'Argentina'
tags: ['country club', 'quartieri residenziali chiusi', 'club', 'sveltekit', 'mercadopago', 'getnet', 'arca', 'telecamere', 'controllo accessi', 'pwa']
authors:
  - name: 'MisTec'
    role: 'Sviluppo e architettura'
---

## Descrizione

Mi Country è una piattaforma per amministrare country club, quartieri residenziali chiusi e club. Riunisce in un unico sistema la riscossione di quote e spese, il rapporto con i soci, le prenotazioni degli spazi comuni e la sicurezza dell'area: portineria, cancelli e telecamere.

Ha due facce: un **pannello di amministrazione** per lo staff del club e un **portale del socio** dove ogni proprietario consulta e paga le sue fatture, prenota le aree comuni, apre ticket e segue le novità. Si installa sul telefono come PWA, con notifiche push e una schermata dedicata quando manca la connessione.

## Portale del Socio

- Fatture del mese e relativo dettaglio, con sconto per pagamento anticipato
- Pagamento online con MercadoPago o Getnet
- Caricamento delle ricevute di bonifico (il club può disattivarlo)
- Adesione all'addebito automatico su carta, quando il club lo abilita
- Storico dei pagamenti ed estratto conto
- Prenotazione delle aree comuni in quattro passaggi: spazio, data, orario e conferma
- Ticket di manutenzione con monitoraggio
- Notizie, chat della comunità per stanze e notifiche push
- Apertura dei cancelli e visione delle telecamere dall'app
- Account con verifica dell'email e autenticazione a due fattori (2FA)

## Pannello di Amministrazione

### Riscossione

- Generazione mensile delle fatture in bozza e pubblicazione ai soci
- Tariffe per categoria di proprietà, servizi extra, maggiorazioni e quote straordinarie
- Interessi di mora per tasso, con arrotondamento, e aggiornamento automatico delle fatture scadute
- Piani di rientro per i debiti
- Registrazione e imputazione dei pagamenti, con protezione contro i pagamenti duplicati
- Fatturazione elettronica ARCA
- Addebito automatico su carta: presentazioni e riconciliazione

### Ricevute con l'IA

Quando un socio carica una ricevuta di bonifico, un modello di IA estrae data, importo e dati dell'operazione perché l'amministratore possa verificarla e approvarla più rapidamente. I dati estratti vengono mostrati come suggerimento e l'approvazione finale resta nelle mani dell'amministratore.

### Accessi e Sicurezza

- **Portineria**: registro degli ingressi con storico
- **Punti di accesso**: apertura remota dei cancelli tramite le integrazioni Tuya e IFTTT
- **Telecamere in diretta**: integrazione con Hik-Connect ed EZVIZ, visibili dal pannello e dal portale del socio
- **Mappa** dell'area con lotti e proprietà

### Comunicazione e Operatività

- Notizie con avviso push alla pubblicazione
- Notifiche push, chat e stanze
- Ticket di manutenzione
- Report esportabili in Excel, generati in background
- Utenti, amministratori con permessi per sezione e audit di azioni ed errori

## Stack Tecnico

- **SvelteKit + Svelte 5** con remote functions, su **Bun**
- **Tailwind CSS 4 + daisyUI 5**, con temi chiaro e scuro personalizzati
- **MikroORM 7 + PostgreSQL**, in un monorepo con pacchetti di dominio, applicazione e infrastruttura
- **Temporal API** per date, giorni di scadenza e fuso orario del club configurabile
- **Worker dei job** separato per email, push, fatturazione ARCA e report
- **Web Push** e PWA installabile
- Integrazioni: **MercadoPago**, **Getnet**, **ARCA**, **Hik-Connect**, **EZVIZ**, **Tuya**, **IFTTT**
- Deployment con **Docker**

## Punti di Forza

- Riscossione completa: fatturazione mensile, interessi, piani di rientro, pagamenti online e addebito automatico
- Verifica delle ricevute assistita dall'IA
- Sicurezza integrata: portineria, cancelli remoti e telecamere sulla stessa piattaforma
- Portale del socio installabile sul telefono, con notifiche push
- Integrazioni attivabili per ogni club dalle impostazioni, senza toccare il codice
