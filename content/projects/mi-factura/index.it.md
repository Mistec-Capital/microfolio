---
title: 'MiFactura - Fatturazione Elettronica Multi-azienda'
description: 'Piattaforma di fatturazione multi-tenant con emissione di documenti elettronici presso ARCA (AFIP), in cui ogni azienda fattura con il proprio CUIT, e incassi tramite link di pagamento e abbonamenti MercadoPago confermati via webhook.'
location: 'Posadas, Misiones, Argentina'
tags: ['fatturazione elettronica', 'arca', 'afip', 'multi-tenant', 'mercadopago', 'webhooks', 'api rest', 'sveltekit', 'postgresql']
authors:
  - name: 'MisTec'
    role: 'Sviluppo Full Stack'
---

## Descrizione

MiFactura è una piattaforma di fatturazione pensata per amministrare più aziende da un'unica installazione. Ogni azienda ha i propri clienti, prodotti, numerazione e configurazione fiscale, ed emette fatture elettroniche presso ARCA (ex AFIP) con il proprio CUIT e certificato: il sistema non è un unico emittente, ma un orchestratore multi-emittente.

Alla fatturazione aggiunge la riscossione: link di pagamento e abbonamenti MercadoPago per azienda, con la conferma dei pagamenti ricevuta via webhook.

## Funzionalità

### Fatturazione Elettronica ARCA

- Configurazione ARCA per azienda: CUIT, certificato e chiave (cifrati nel database), ambiente di collaudo o di produzione
- Emissione di Fattura A, B o C in base alla posizione IVA del cliente, con ottenimento del CAE
- Ciclo fiscale esplicito: bozza, in attesa di autorizzazione, autorizzata, respinta e annullata
- Fattura autorizzata immutabile, con una copia congelata dei dati inviati
- Note di credito del tipo corrispondente alla fattura originale per annullare i documenti

### Gestione Commerciale

- Clienti con identità fiscale (CUIT, CUIL, DNI, passaporto) e contatti
- Prodotti, aliquote, preventivi e condizioni di pagamento
- Pagamenti applicabili a una o più fatture, con saldo e stato di incasso per fattura
- Fatture ricorrenti generate automaticamente in base alla loro frequenza
- Invio delle fatture via email con PDF allegato e monitoraggio di invio e lettura
- Numerazione propria per azienda, con prefisso e formato configurabili, e moduli attivabili per azienda

### Incassi con MercadoPago

- Credenziali MercadoPago per azienda
- Link di pagamento per fattura e checkout con pagine di esito positivo, in sospeso ed errore
- Piani e abbonamenti con sospensione, ripresa e cancellazione
- Webhook dei pagamenti per azienda con chiave segreta propria, che aggiorna lo stato di incasso

### Piattaforma e Integrazione

- Pannello di piattaforma per amministrare tenant e utenti
- API REST v1 di clienti e fatture, con token di accesso e ricerca dei clienti per ID esterno
- Ruoli e permessi, autenticazione con verifica dell'email e secondo fattore
- Audit, notifiche push e report generati in background

## Stack Tecnico

- **SvelteKit** su **Bun**, con remote functions
- **PostgreSQL** + **MikroORM** in un monorepo a livelli (dominio, infrastruttura e applicazione)
- **@arcasdk/core** per i web service di fatturazione di ARCA
- **SDK di MercadoPago** dietro un livello di provider di pagamento, predisposto per aggiungere altri provider
- Worker dei job per email, fatture ricorrenti e report
- Deployment con **Docker**

## Punti di Forza

- Vera multi-azienda: ogni azienda fattura e incassa con le proprie credenziali fiscali e di pagamento
- Stati fiscale, di invio e di incasso separati, fedeli al circuito di fatturazione argentino
- Fatturazione, riscossione e abbonamenti in un'unica piattaforma
- API e webhook per integrarla con altri sistemi
