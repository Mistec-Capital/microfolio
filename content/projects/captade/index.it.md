---
title: 'CAPTADE - Sistema di Individuazione dei Talenti Sportivi'
description: 'Piattaforma di valutazione educativa con test fisici e valutazioni psicologiche per l''individuazione e il monitoraggio dei talenti sportivi scolastici, con app offline per il lavoro sul campo.'
location: 'Posadas, Misiones, Argentina'
tags: ['valutazione educativa', 'sport', 'talento sportivo', 'pubblica amministrazione', 'offline-first', 'mobile', 'PDF']
authors:
  - name: 'MisTec'
    role: 'Sviluppo e architettura'
---

## Descrizione Generale

CAPTADE è un sistema di valutazione educativa che consente di gestire scuole, studenti e sessioni di valutazione con due flussi paralleli: test fisici (misurazioni delle prestazioni) e valutazioni psicologiche. Include ruoli distinti (admin, supervisore, valutatore) con permessi granulari, dashboard statistiche, esportazione dei risultati e generazione di report in PDF. Dispone inoltre di un'app mobile offline che permette ai valutatori di effettuare le misurazioni sul campo senza connessione e di sincronizzare i dati con il server quando tornano ad avere internet.

## Origine

CAPTADE è l'evoluzione del Sistema di Individuazione dei Talenti Sportivi che abbiamo sviluppato nel 2023 per il Ministero dello Sport di Misiones: una piattaforma web e mobile con cui gli insegnanti di educazione fisica valutavano le prestazioni fisiche degli alunni delle scuole provinciali e generavano report secondo le tabelle di riferimento del ministero. La versione attuale aggiunge la valutazione psicologica, ruoli e permessi granulari e un'app offline-first per il lavoro sul campo.

## Funzionalità Principali

- Gestione completa di scuole, studenti e sessioni di valutazione
- Flusso di test fisici con misurazioni delle prestazioni
- Flusso parallelo di valutazioni psicologiche
- Ruoli distinti: admin, supervisore e valutatore
- Permessi granulari per istituto e per sessione
- Dashboard statistiche per scuola, zona e disciplina
- Esportazione dei risultati in più formati
- Generazione automatica di report in PDF
- App mobile offline-first per la valutazione sul campo
- Sincronizzazione automatica al ripristino della connettività

## Dettagli Tecnici

- Piattaforma web amministrativa con ruoli e permessi
- App mobile offline-first con persistenza locale
- Motore di sincronizzazione con risoluzione dei conflitti
- Database relazionale con audit completo
- Generazione server-side di PDF con le tabelle di riferimento ministeriali
- Dashboard reattive con aggregazioni in tempo reale
- API REST versionata con autenticazione basata sui ruoli

## Vantaggi

- Valutazione completa: dimensione fisica e psicologica
- Lavoro sul campo senza dipendere dalla connettività
- Individuazione precoce dei talenti sportivi a livello provinciale
- Tracciabilità istituzionale completa di ogni valutazione
- Riduzione significativa dei tempi di inserimento manuale
- Report pronti per la revisione tecnica e ministeriale
