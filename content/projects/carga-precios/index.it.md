---
title: 'Carga de Precios - Database dei Prezzi dei Supermercati'
description: 'Strumento di dati che ogni giorno scarica i prezzi di supermercati e grossisti di tutto il paese e li normalizza in un database DuckDB: esercizi commerciali, punti vendita, prodotti per EAN e oltre 15 milioni di prezzi pronti per l''analisi.'
location: 'Argentina'
tags: ['dati', 'prezzi', 'etl', 'duckdb', 'python', 'supermercati']
authors:
  - name: 'MisTec'
    role: 'Ingegneria dei dati'
---

## Descrizione

Carga de Precios è lo strumento di dati alla base di **Mi Precio**. Ogni giorno scarica i prezzi di supermercati e grossisti di tutto il paese, li pulisce e li salva in un database pronto per le interrogazioni.

## Funzionalità

### Download

- Scarica il pacchetto di prezzi del giorno, o quello di qualsiasi giorno della settimana
- Download sicuro a blocchi: un file scaricato a metà non sovrascrive mai quello precedente

### Caricamento e Normalizzazione

- Carica esercizi commerciali, insegne, punti vendita, prodotti e prezzi di ogni esercizio
- Gestisce le differenze tra esercizi: colonne con nomi diversi, intestazioni insolite e file non in UTF-8
- Identifica ogni prodotto tramite il suo EAN quando l'esercizio lo fornisce, altrimenti tramite il codice interno
- Prezzo finale con e senza IVA, prezzo per collo per i grossisti e fino a due promozioni con la relativa dicitura
- Registro di ogni caricamento con le righe caricate e scartate

### Consultazione

- Riepilogo di quanto caricato: totali, giorni per esercizio e prezzi per data
- Database DuckDB interrogabile in SQL per l'analisi e per alimentare Mi Precio

## In Cifre

- 34 esercizi commerciali e 2.777 punti vendita nelle 24 province
- Oltre 95.000 prodotti
- Oltre 15 milioni di prezzi caricati

## Stack Tecnico

- **Python** con una propria interfaccia a riga di comando (`bajar`, `cargar`, `resumen`)
- **DuckDB** per leggere i file e salvare il database analitico in un unico file
- Senza dipendenze pesanti: solo la libreria standard e DuckDB

## Punti di Forza

- Trasforma dati disordinati di decine di esercizi in un database pulito e interrogabile
- Veloce: milioni di righe al giorno caricate in un unico file, senza server di database
- È il database di **Mi Precio**
