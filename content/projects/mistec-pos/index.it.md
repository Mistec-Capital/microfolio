---
title: 'Mistec POS - Punto Vendita da Banco'
description: 'Punto vendita da banco adattato all''Argentina: incasso reale in contanti (con resto), MercadoPago Point, QR/bonifico e carta tramite POSnet, sconti e maggiorazioni manuali, vendite in sospeso, chiusura di cassa e fatturazione elettronica AFIP. Condivide il backend Medusa con il negozio online.'
location: 'Posadas, Argentina'
tags: ['pos', 'punto vendita', 'medusa', 'sveltekit', 'mercadopago', 'afip', 'chiusura di cassa', 'argentina', 'retail']
authors:
  - name: 'MisTec'
    role: 'Sviluppo Full Stack'
---

## Descrizione

Mistec POS è un punto vendita da banco pensato per il commercio argentino. Gira sullo stesso backend di commercio Medusa del negozio online, così catalogo, magazzino, prezzi e ordini sono un'unica fonte di verità: ciò che si vende in negozio e ciò che si vende online condividono lo stesso inventario.

L'interfaccia è ottimizzata per la vendita rapida alla cassa: catalogo per categorie, carrello agile, scelta del metodo di pagamento ed emissione dello scontrino.

## Funzionalità

### Incasso Reale (Argentina)

Quattro metodi di pagamento tipici del banco, con il metodo usato registrato nell'ordine di Medusa:

- **Contanti con resto in tempo reale**: campo "Paga con $", calcolo del resto a schermo e pulsante di incasso bloccato se l'importo non basta
- **MercadoPago Point** (lettore fisico): incasso asincrono confermato tramite polling, con finestra "in attesa del lettore" e possibilità di annullare
- **QR / bonifico**: con campo facoltativo per il riferimento della ricevuta
- **Carta tramite POSnet / Lapos esterno**: con numero di lotto/operazione

### Sconti e Maggiorazioni

Rettifica manuale sul totale della vendita, in percentuale o in pesos, libera e senza limiti, come in una tipica cassa argentina. La rettifica si riflette nel totale dell'ordine, quindi arriva in modo coerente a cassa, fattura e ricevuta.

### Operatività di Cassa

- Vendite in sospeso (parcheggiare e riprendere gli scontrini)
- Chiusura di cassa: registrazione di ogni vendita per apertura, chiusura e controllo
- Login dell'operatore/cassiere
- Gestione del cliente associato alla vendita
- Scontrino di vendita a schermo

### Fatturazione Elettronica

Emissione della fattura elettronica AFIP/ARCA con ottenimento del CAE, componendo l'importo da fatturare a partire dal totale dell'ordine.

## Stack Tecnico

- **Medusa** come backend di commercio, condiviso con il negozio online
- **SvelteKit** per l'interfaccia del POS, che comunica con la Store API di Medusa
- **Provider di pagamento personalizzati** nel backend (`manual-pos`, `mp-point`) e subscriber per la cattura automatica del pagamento all'invio dell'ordine
- **MercadoPago Point** con flag di simulazione per provare l'intero flusso senza lettore fisico
- Roadmap **PWA / offline** per continuare a vendere in contanti senza connessione e sincronizzare al ritorno della rete
- Monorepo **Turborepo** condiviso con il backend e lo storefront

## Punti di Forza

- Stesso backend del negozio online: magazzino, prezzi e ordini unificati tra negozio fisico e online
- Incasso reale adattato all'Argentina (contanti, MercadoPago Point, QR, POSnet)
- Sconti/maggiorazioni manuali che si riflettono in modo coerente su cassa, fattura e ricevuta
- Operatività di banco completa: vendite in sospeso, chiusura di cassa e login del cassiere
- Fatturazione elettronica AFIP integrata nel flusso di vendita
