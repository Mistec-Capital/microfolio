---
title: 'Fattivo - Gestione per Servizi sul Campo'
description: 'SaaS multi-tenant per aziende di servizi sul campo (idraulica, impianti elettrici, climatizzazione e altri settori) che copre il ciclo cliente → preventivo → intervento → fattura → incasso, con web per l''ufficio, app Android per il tecnico, assistente IA e una ricerca pubblica dove i residenti richiedono servizi.'
location: 'Roma, Italia'
tags: ['saas', 'servizi sul campo', 'field service', 'mobile', 'expo', 'sveltekit', 'pagamenti online', 'WhatsApp', 'IA', 'offline', 'marketplace', 'multi-tenant']
authors:
  - name: 'MisTec'
    role: 'Prodotto e sviluppo full stack'
---

## Descrizione

Fattivo è una piattaforma gestionale per aziende di servizi sul campo: idraulici, elettricisti, tecnici della climatizzazione e, grazie all'adattamento per settore, anche altri mestieri e servizi su appuntamento. Organizza la giornata del team dall'inizio alla fine: si prepara il preventivo, si pianifica, il tecnico chiude l'intervento dal telefono e la fattura esce con le stesse righe e gli stessi totali.

Sono due applicazioni su un unico backend: una web per chi coordina dall'ufficio e un'app mobile per chi lavora sul campo. Entrambe scrivono sugli stessi interventi in tempo reale e condividono le regole di business.

## Funzionalità

### Ciclo Commerciale

- Scheda clienti con indirizzo, contatti, note da tenere presenti e storico di interventi, preventivi e fatture
- Preventivi da un catalogo di servizi con prezzo e imposte, approvabili dal cliente tramite un link pubblico, senza creare un account
- Conversione automatica del preventivo approvato in intervento, e dell'intervento completato in fattura
- Fatture con scadenze, pagamenti parziali, PDF e incasso in contanti, con bonifico o con pagamento online
- Invio tramite WhatsApp ed email con modelli configurabili

### Agenda e Lavoro sul Campo

- Agenda settimanale per tecnico, vista del giorno e avviso di conflitti quando due interventi si sovrappongono
- Schermata "Oggi" per il tecnico: cosa viene dopo, come arrivarci e chi chiamare
- Note e foto dell'intervento, e chiusura dal telefono
- Coda offline nell'app per le azioni sul campo, con tentativi idempotenti al ritorno del segnale
- Ruoli di titolare, amministratore, coordinatore e tecnico; il tecnico vede solo gli interventi assegnati a lui

### Assistente con IA

- Domande in linguaggio naturale sull'attività, con risposte basate sui dati reali e sui permessi di chi chiede
- Proposta di azioni (pianificare, riprogrammare, registrare un pagamento, aggiungere una nota) che vengono eseguite solo dopo la conferma
- Dettatura vocale e lettura delle risposte, con modalità vivavoce sul telefono
- Bozze di messaggi di follow-up e richieste di recensione, con revisione umana
- Attivazione facoltativa per organizzazione e limiti mensili di utilizzo

### Marketing e Marketplace

- Monitoraggio di richieste, preventivi senza risposta e clienti da fidelizzare
- Profilo pubblico dell'attività con recensioni da 1 a 5 stelle che nascono solo da interventi conclusi
- Ricerca pubblica per settore e località, basata su un database proprio di località e quartieri, con mappe
- Richieste dei residenti: il residente pubblica ciò di cui ha bisogno, le attività della zona rispondono con messaggi e proposte, e quella scelta conferma l'intervento

### Operatività

- Onboarding per settore con servizi suggeriti e vocabolario proprio di ogni attività (intervento, appuntamento, visita)
- Report con periodo selezionabile e confronto con il periodo precedente
- Manuale integrato, tour guidati e video per ogni schermata
- Interfaccia in spagnolo e inglese
- Pannello di piattaforma per amministrare le organizzazioni

## Stack Tecnico

- **Monorepo Bun** con architettura a livelli: `domain`, `application`, `infrastructure` e `api-client`
- **SvelteKit** per il web e per l'API REST usata dall'app mobile
- **Expo / React Native** per l'app sul campo, distribuita come APK Android
- **MikroORM + PostgreSQL (PostGIS)**, multi-tenant con filtro per organizzazione
- **graphile-worker** per email, notifiche push, PDF e attività pianificate
- **Gateway di pagamento** con webhook verificati tramite firma
- **DeepSeek** per l'assistente e le bozze IA, lato server
- **Google Maps** su web e mobile
- Produzione su VPS con **Docker Compose**, tunnel Cloudflare e backup giornalieri
- Test unitari e di integrazione con Bun, Jest su mobile ed E2E con Playwright su mobile e desktop

## Punti di Forza

- Dal preventivo all'incasso senza riscrivere nulla: ogni passaggio porta con sé il successivo
- L'ufficio e il campo vedono gli stessi dati in tempo reale
- Pensato per la quotidianità del mestiere: imposte in base al regime fiscale dell'attività, pagamenti online e WhatsApp
- Un assistente IA che consulta e propone, ma non scrive mai senza conferma
- Marketplace a due lati che mette in contatto i residenti con le attività della zona
