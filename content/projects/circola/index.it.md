---
title: 'Circola - Gestione per Associazioni e Spazi Culturali'
description: 'SaaS multi-associazione per i consigli direttivi di associazioni e piccoli spazi culturali: soci e tessere, quote, eventi, turni dei volontari, finanze, documenti, attività e convenzioni in un unico posto, con portale del socio, app Android e una guida IA. In italiano, spagnolo e inglese.'
location: 'Roma, Italia'
tags: ['saas', 'associazioni', 'gestione dei soci', 'quote', 'eventi', 'turni', 'ia', 'multi-tenant', 'i18n', 'sveltekit', 'expo', 'pwa']
authors:
  - name: 'MisTec'
    role: 'Prodotto e sviluppo full stack'
---

## Descrizione

Circola è la scrivania condivisa del consiglio direttivo di un'associazione o di un piccolo spazio culturale. È pensato per i circoli di origine italiana e le piccole associazioni gestite con tempo volontario: chi ha pagato, chi deve rinnovare la tessera, chi copre il turno del sabato e quanto è costato un evento, in un unico posto invece di fogli e tabelle.

È multi-associazione: qualsiasi consiglio direttivo può creare la propria associazione dalla registrazione pubblica con verifica dell'email, e chi fa parte di più consigli passa dall'uno all'altro con lo stesso utente. L'interfaccia funziona altrettanto bene sul telefono e sul computer, ed è disponibile in italiano, spagnolo e inglese.

## Funzionalità

### Soci e Tessere

- Scheda di ogni socio con recapiti, data di iscrizione e note
- Stato della tessera a colpo d'occhio: attiva, in scadenza, scaduta o in attesa di pagamento
- Periodo associativo configurabile, rinnovi e storico
- Avvisi nell'app prima della scadenza, con preavviso configurabile
- Ricerca, filtri ed esportazione in CSV

### Quote e Finanze

- Registrazione dei pagamenti in contanti, bonifico o carta/POS, quote non pagate, pagamenti da verificare ed esenzioni con motivazione
- Entrate e uscite per categoria, collegate a eventi, quote o altre attività
- Riepilogo del saldo, libro cassa e report esportabili

### Attività

- Eventi con luogo, data, posti disponibili, responsabili, elenco dei partecipanti e presenze, con le relative entrate e uscite
- Turni dei volontari con numero di persone necessarie, assegnazione e vista dei turni scoperti
- Compiti con priorità, responsabile, scadenza e promemoria

### Amministrazione

- Documenti (statuti, verbali, convenzioni, moduli) con categorie, etichette, anteprima e date di revisione o scadenza
- Convenzioni e accordi con il relativo monitoraggio
- Note condivise del consiglio direttivo
- Registro delle attività: chi ha modificato cosa e quando
- Utenti del consiglio direttivo con inviti e revoca degli accessi

### Portale del Socio e App Mobile

- Portale in cui ogni socio vede la propria tessera, le quote e i propri dati, accedendo con email e codice, senza password
- Richieste di correzione dei dati che arrivano al consiglio direttivo come notifica
- App Android con notifiche push

### Guida IA

- Assistente che spiega la schermata in cui si trova l'utente ed evidenzia il pulsante giusto
- Si limita a spiegare, non modifica mai i dati; si attiva per associazione
- Domande a voce e risposte lette ad alta voce
- I dati sensibili (email, telefoni, IBAN, codici fiscali) vengono sostituiti prima di inviare la richiesta al modello

### Piattaforma

- Pannello dell'operatore per gestire associazioni, utenti, registrazione e sicurezza
- Piano gratuito con limiti di soci e di spazio di archiviazione per associazione
- Centro assistenza con guide e brevi video, e pagina delle novità per versione

## Stack Tecnico

- **SvelteKit 2 + Svelte 5** su **Bun**, con daisyUI 5 e Tailwind 4
- **MikroORM + PostgreSQL**, multi-tenant per associazione
- **Paraglide** per l'i18n in italiano, spagnolo e inglese
- **Expo / React Native** per l'app Android, con client API tipizzato
- Processi in background per promemoria e notifiche
- **DeepSeek** per la guida IA
- PWA installabile, temi chiaro e scuro
- Produzione su VPS con **Docker Compose**, tunnel Cloudflare, migrazioni automatiche e backup giornalieri

## Punti di Forza

- Tutto in un unico posto e collegato: un pagamento porta al socio, e il socio ai suoi eventi e turni
- Semplice per un volontario che accede una volta a settimana, senza il peso di un ERP
- Multilingue fin dalla progettazione, per associazioni di origine italiana
- Portale del socio senza password e app mobile per il consiglio direttivo
