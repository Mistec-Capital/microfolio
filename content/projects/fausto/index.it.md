---
title: 'Fausto - ERP con Copilota IA per PMI'
description: 'ERP multi-azienda per le PMI argentine che riunisce CRM, conti clienti e incassi, vendite, magazzino, produzione, contabilità e fatturazione elettronica ARCA in un unico database, con un copilota IA che consulta e opera sui dati dell''attività chiedendo conferma prima di ogni azione.'
location: 'Posadas, Misiones, Argentina'
tags: ['ERP', 'CRM', 'IA', 'copilota', 'MCP', 'AFIP', 'ARCA', 'fatturazione elettronica', 'MercadoPago', 'sveltekit', 'saas', 'Argentina', 'PMI']
authors:
  - name: 'MisTec'
    role: 'Prodotto e sviluppo full stack'
---

## Descrizione

Fausto è un ERP con un copilota di intelligenza artificiale pensato per la realtà fiscale e operativa della PMI argentina: negozi, distributori, officine e aziende di servizi. Riunisce in un solo sistema ciò che di solito è distribuito tra tre o quattro strumenti: fatturazione, conti clienti, magazzino, acquisti, tesoreria, contabilità e paghe.

Il punto di forza è il copilota: invece di un chatbot aggiunto a lato, è un assistente che lavora sui dati reali dell'attività tramite strumenti MCP. Può rispondere a "chi mi deve soldi da più di 30 giorni?" o preparare un link di pagamento per un cliente, e prima di muovere un solo peso chiede sempre conferma.

È multi-azienda: ogni organizzazione è uno spazio separato, con registrazione pubblica e verifica dell'email, edizioni che abilitano i moduli in base al piano e preset in base al tipo di attività.

## Moduli

### Clienti, Incassi e CRM

- Conto corrente clienti, gestione degli incassi e dunning
- Accordi e piani di pagamento, interessi di mora
- Portale clienti e portale di supporto tramite token
- Lead, opportunità, pipeline e campagne

### Vendite e Commercio

- Ciclo preventivo → vendita → incasso (quote-to-cash)
- Listini prezzi, cataloghi e negozio online
- Punto vendita e abbonamenti

### Finanza, Contabilità e Imposte

- Fatturazione elettronica ARCA/AFIP (Factura A, B e C, FCE MiPyME) con SDK proprio per WSAA, WSFEv1, WSMTXCA e WSFEX
- Motore fiscale argentino: IVA, Ingresos Brutos, Convenio Multilateral, ritenute e percezioni
- Libro IVA Digital, piano dei conti, registrazioni contabili automatiche e bilanci
- Banche, assegni ed e-cheq, riconciliazione, tesoreria e rettifica per inflazione
- Paghe e provvigioni

### Magazzino e Produzione

- Inventario, lotti e produzione
- Gestione della qualità (QMS), cespiti e ammortamenti

### Copilota IA

- Domande in linguaggio naturale su saldi, debiti, magazzino e vendite
- Azioni sull'attività (fatturare, registrare incassi, inviare link di pagamento) sempre con conferma esplicita
- Server MCP proprio che espone le operazioni dell'ERP come strumenti
- Libreria condivisa di tecniche di analisi per il copilota
- Ricerca semantica sui dati con pgvector

## Stack Tecnico

- **SvelteKit 2 + Svelte 5** su **Bun**, in un monorepo con pacchetti propri (`afip-sdk`, `tax-engine`, `mp-sdk`, `ai-prompts`)
- **MikroORM + PostgreSQL** con pgvector, multi-tenant per organizzazione
- **Graphile Worker** per attività asincrone e processi pianificati per organizzazione
- **Anthropic SDK e OpenAI SDK** per il copilota, su un **server MCP** proprio
- Gateway di pagamento argentini: **MercadoPago**, MODO, Ualá e Naranja X
- Autenticazione propria con OAuth (Google/Facebook) e 2FA, RBAC per modulo
- Interfaccia in spagnolo con i18n (Paraglide), temi scuro e chiaro, design system proprio "Pampa"
- App mobile in **Expo** per consultare e approvare dal telefono
- Deploy con **Docker Compose** su VPS, tunnel Cloudflare e backup giornalieri
- Test unitari con bun:test ed E2E con Playwright

## Punti di Forza

- Un solo sistema invece di molti, con il commercialista invitato all'interno dell'organizzazione
- Un copilota IA che opera sui dati reali, non una chat generica, e che non agisce mai senza conferma
- Fatto per la normativa argentina: ARCA, condizioni IVA, Libro IVA Digital, assegni e ritenute
- Importi, saldi e scadenze leggibili a colpo d'occhio, perché in una PMI sono i numeri a generare fiducia
