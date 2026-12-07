---
title: 'MiClinica - Cartella Clinica e Preventivi'
description: 'Software modulare installabile in cliniche e studi medici: cartella clinica elettronica, diagnosi auxologica pediatrica e generatore di preventivi con esportazione in PDF. Una reimplementazione moderna e multiutente dei sistemi REP e DAx.'
location: 'Posadas, Argentina'
tags: ['sanità', 'pediatria', 'cartella clinica', 'preventivi', 'auxologia', 'on-premise', 'installabile']
authors:
  - name: 'MisTec'
    role: 'Sviluppo Full Stack'
---

## Descrizione

MiClinica è un software modulare installabile on-premise in cliniche e studi medici. Unisce cartella clinica elettronica, diagnosi auxologica pediatrica e generatore di preventivi in un'unica applicazione multiutente che gira all'interno della rete della clinica.

Reimplementa i sistemi legacy REP e DAx in un'architettura web moderna.

## Moduli

### Cartella Clinica

Gestione di pazienti, professionisti e visite. Anamnesi, motivi della visita, malattia attuale, diagnosi ICD-10, esami complementari con allegati, terapie con prontuario farmaceutico (oltre 13.000 prodotti) e consulti specialistici.

### Esame Obiettivo

Parametri vitali e antropometria con calcolo automatico di percentili e punteggi Z secondo l'OMS. Peso, altezza, IMC e circonferenza cranica, con correzione per la prematurità.

### Diagnosi Auxologica (DAx)

Monitoraggio longitudinale della crescita. Calcolo di Statura Media Familiare, Indice Ponderale, McLaren, Velocità di Crescita Staturale (Tanner-Whitehouse), Previsione della Statura Adulta e Target Genitoriale. Supporto per i riferimenti OMS, NCHS, SAP, CLAP, Sardá e Fundacredesa.

### Grafici di Crescita

11 curve interattive (Peso/Età, Altezza/Età, BMI, CLAP, Sardá, Velocità di Crescita Staturale, ecc.) con il punto del paziente sovrapposto ai percentili. Esportabili come immagine o in stampa.

### Preventivi

Modulo centrale del sistema. Generazione rapida di preventivi a partire da prestazioni precaricate, associati ai pazienti ed esportabili in PDF.

- CRUD di prestazioni/prodotti con codice, prezzo e stato
- Voci con quantità, prezzo, note e posizione odontoiatrica (dente, superficie, settore)
- Sconti percentuali o fissi
- Esportazione PDF con logo, dati della clinica e firma
- Storico per paziente con ricerca, filtri, duplicazione e modifica delle bozze

### Report ed Esportazione

Report PDF di visite, esami obiettivi e consulti, filtrabili per data. Griglie esportabili in CSV/TXT con dati neonatali e dei controlli.

### Configurazione

Personalizzazione per clinica: prontuario farmaceutico, diagnosi personalizzate, riferimenti alternativi all'ICD-10, dati commerciali e branding del PDF.

## Punti di Forza

- Modulare: ogni clinica attiva i moduli di cui ha bisogno
- Installazione on-premise: dati e backup restano all'interno della clinica
- Multiutente e collaborativo all'interno della rete locale
- Calcoli auxologici automatici secondo gli standard internazionali
- Generatore di preventivi integrato con la cartella clinica del paziente
