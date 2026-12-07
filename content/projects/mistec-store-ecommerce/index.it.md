---
title: 'Mistec Store - Ecommerce Headless'
description: 'Negozio online headless costruito su Medusa e SvelteKit: catalogo multi-regione, carrello con promozioni, checkout in più passaggi con spedizione e pagamento, account cliente con storico degli ordini. Backend di commercio condiviso con il POS.'
location: 'Posadas, Argentina'
tags: ['ecommerce', 'headless', 'medusa', 'sveltekit', 'multi-regione', 'checkout', 'carrello', 'stripe']
authors:
  - name: 'MisTec'
    role: 'Sviluppo Full Stack'
---

## Descrizione

Mistec Store è un negozio online headless: uno storefront disaccoppiato che consuma la Store API di un backend di commercio Medusa. Catalogo, inventario, prezzi e ordini risiedono in un unico backend, che alimenta anche il POS da banco, mantenendo un'unica fonte di verità per tutta l'attività commerciale.

Il frontend è costruito con SvelteKit, con rilevamento automatico del Paese e supporto multi-regione per vendere in valute e zone di spedizione diverse.

## Funzionalità

### Catalogo

- Navigazione per categorie e collezioni
- Pagina prodotto con selezione delle varianti (taglia, colore, ecc.)
- Elenchi con prezzi e disponibilità per regione
- Rilevamento automatico del Paese e routing tramite `countryCode`

### Carrello e Promozioni

- Carrello persistente con gestione delle quantità
- Applicazione di codici promozionali e sconti
- Calcolo dei totali per regione e valuta

### Checkout in Più Passaggi

- Dati di spedizione e scelta del metodo di evasione
- Scelta del metodo di pagamento (integrazione con Stripe facoltativa)
- Conferma e invio dell'ordine

### Account Cliente

- Registrazione e accesso
- Storico degli ordini e dettaglio di ogni acquisto
- Gestione degli indirizzi
- Trasferimento degli ordini tra account

## Stack Tecnico

- **Medusa** come backend di commercio (catalogo, inventario, carrelli, ordini, regioni)
- **SvelteKit** per lo storefront, con caricamento dei dati lato server per ogni rotta
- **Architettura headless**: il frontend comunica con la Store API di Medusa
- **Multi-regione** con valute e zone di spedizione configurabili
- **Stripe** come gateway di pagamento (facoltativo)
- Monorepo **Turborepo** condiviso con il backend e il POS

## Punti di Forza

- Headless: lo storefront è indipendente e sostituibile senza toccare il backend
- Unico backend di commercio condiviso con il POS (magazzino, prezzi e ordini unificati)
- Multi-regione e multi-valuta con rilevamento automatico del Paese
- Catalogo con varianti e promozioni native di Medusa
- Server-side rendering con SvelteKit per buone prestazioni e SEO
