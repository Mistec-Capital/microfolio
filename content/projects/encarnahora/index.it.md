---
title: 'EncarnAhora - Piattaforma Commerciale e Turistica di Encarnación'
description: 'Prototipo navigabile di una piattaforma digitale per la zona commerciale di Encarnación: mappa 3D con negozi e offerte per il turista, pannello per il commerciante e cruscotto di dati per il Comune. In spagnolo, portoghese e inglese.'
location: 'Encarnación, Paraguay'
tags: ['turismo', 'commercio', 'mappe', 'maplibre', 'sveltekit', 'pwa', 'i18n', 'smart city', 'Paraguay']
authors:
  - name: 'MisTec'
    role: 'Design e sviluppo'
---

## Descrizione

EncarnAhora è un prototipo ad alta fedeltà di una piattaforma digitale per la zona commerciale di Encarnación, in Paraguay, la città all'altro capo del ponte San Roque González che la collega a Posadas. Mette in contatto in un unico sistema tre attori: il turista che attraversa il confine per fare acquisti o per passeggiare, il commerciante che vuole raggiungerlo e il Comune, che ha bisogno di dati per prendere decisioni.

È pensato per essere presentato alle autorità locali, alla camera di commercio e a possibili sponsor: è uno showcase navigabile che dà la sensazione di un prodotto finito, con dati dimostrativi su uno schema di produzione reale, combinati con informazioni pubbliche ufficiali della città.

## Le tre viste

### Turista

- **Mappa 3D della città** con negozi per zona (Circuito Comercial, Centro, Costanera, Shoppings, Puente), edifici in volume, rotazione e modalità satellitare
- **Offerte in tempo reale** con conto alla rovescia, filtri per metodo di pagamento (accetta pesos argentini, tax-free, aperto ora, vicino a me)
- **Eventi** della città, come il Carnaval Encarnaceno
- **Passaporto gamificato**: percorsi con timbri, livelli e premi riscattabili, inclusi i percorsi turistici ufficiali del Comune con le loro tappe reali
- **Informazioni pratiche**: stato delle spiagge secondo l'avviso ufficiale, servizi per il visitatore e parcheggio con la tariffa ufficiale
- **Telecamera comunale in diretta sulla Costanera**, integrata nel pannello informativo
- Scheda pubblica di ogni negozio

### Commerciante

Pannello con la scheda del negozio, gestione delle offerte, analisi delle visite e piani di abbonamento.

### Comune

Cruscotto istituzionale con mappa di calore dell'attività (esagoni H3), stato del ponte, report, elenco dei negozi e un livello reale di zonizzazione urbana (FOT).

## Stack Tecnico

- **SvelteKit 2 con Svelte 5** e TypeScript strict
- **MapLibre GL** con mappe vettoriali di MapTiler e stili propri (chiaro e scuro)
- **deck.gl** per i livelli analitici in 3D
- **Paraglide** per l'interfaccia in spagnolo, portoghese e inglese
- **Tailwind CSS 4** e componenti shadcn-svelte
- PWA installabile e design responsive per smartphone
- Predisposto per il deploy su Cloudflare Pages

## Punti di Forza

- Un'unica piattaforma per turista, commercio e governo locale
- Pensata per la realtà di frontiera: pagamenti in pesos, tax-free e stato del ponte
- Dati pubblici ufficiali del Comune integrati nell'esperienza
- Trilingue per il visitatore argentino, brasiliano e straniero
- Presentazione executive inclusa nell'applicazione stessa, esportabile in PDF
