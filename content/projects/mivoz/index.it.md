---
title: 'MiVoz - Valutazione e Pratica della Comunicazione Orale'
description: 'Web app gratuita che analizza una breve registrazione vocale e restituisce una valutazione di come suona la tua comunicazione (sicurezza, convinzione, energia, chiarezza, scioltezza ed espressività) con consigli concreti, oltre a un percorso di pratica, un simulatore di domande e l''analisi di presentazioni lunghe.'
location: 'Posadas, Misiones, Argentina'
tags: ['ia', 'analisi vocale', 'speech-to-text', 'whisper', 'comunicazione', 'sveltekit', 'python', 'pwa', 'llm']
authors:
  - name: 'MisTec'
    role: 'Prodotto, IA e sviluppo full stack'
---

## Descrizione

MiVoz è uno strumento web per esercitarsi a parlare. La persona registra circa 30 secondi dal telefono o dal computer e riceve all'istante una valutazione della sua comunicazione orale, con punteggi da 0 a 10 su sei dimensioni (sicurezza, convinzione, energia, chiarezza, scioltezza ed espressività), le osservazioni concrete che li spiegano e fino a tre consigli, in spagnolo rioplatense.

Il prodotto è esplicito su ciò che misura: descrive come suona la comunicazione, non come si sente la persona. Non è rilevamento delle emozioni né una diagnosi psicologica. I punteggi sono calibrati con i percentili di registrazioni reali e validati da un panel di valutatori umani; le dimensioni meno affidabili vengono mostrate come livelli espressi a parole e in beta.

## Funzionalità

### Valutazione in 30 secondi

- Registrazione dal browser o caricamento di un file audio o video
- Punteggi e livelli per dimensione, con intercalari evidenziati nella trascrizione ed esitazioni rilevate
- Avviso di audio rumoroso che riduce l'affidabilità del risultato invece di penalizzare la persona
- Report sintetico e completo, a schermo e in PDF

### Modalità lunga: pitch, presentazioni ed esami orali

Per registrazioni fino a 45 minuti con uno o più parlanti: distingue chi parla e quando, assegna un punteggio a ogni segmento, mostra l'evoluzione e la stanchezza (inizio rispetto alla fine) e segnala momenti precisi su una timeline che salta al punto dell'audio.

### Pratica

- **Percorso di esercizi** in base all'obiettivo e ai giorni a settimana scelti, con serie consecutive, progressi e promemoria via email o notifica push
- **Simulatore di domande**: domande e domande di approfondimento in base al ruolo, eventualmente lette ad alta voce, con un riscontro per ogni risposta
- **Coach del copione**: suggerisce tagli e frasi più concrete per rientrare nel tempo obiettivo
- **Prova con teleprompter**: il riconoscimento vocale gira nel browser e nulla esce dal dispositivo
- **Evento**: caricare la registrazione reale di una presentazione e confrontarla con le prove
- **Classi**: un docente segue l'evoluzione dei suoi studenti

## Dettagli Tecnici

- **Servizio di analisi in Python (FastAPI)**: caratteristiche acustiche con Praat/parselmouth e librosa (tono, intensità, pause, jitter/shimmer), più caratteristiche del testo (intercalari, frasi evasive, chiusure ascendenti)
- **Trascrizione con Whisper large-v3** (whisper.cpp), su GPU serverless o locale
- **Modello proprietario** (XLS-R con fine-tuning) per i giudizi sperimentali, al posto di modelli con licenze non commerciali
- **Separazione dei parlanti** con impronte vocali ECAPA per la modalità lunga
- **Report narrato da un LLM** a partire da numeri e fatti misurati, non da supposizioni
- **Web app in SvelteKit + Bun** con Postgres, MikroORM e coda di lavori; PWA con notifiche push
- Deployment con Docker Compose su server proprio
- Consenso esplicito: conservare l'audio per l'addestramento è facoltativo e, senza questo permesso, l'audio viene cancellato dopo un certo periodo

## Punti di Forza

- Valutazione immediata e gratuita a partire da una breve registrazione
- Onestà metodologica: viene dato più peso a ciò che coincide con il giudizio umano
- Pensato per lo spagnolo rioplatense, compresi i suoi intercalari
- Dalla misurazione alla pratica: esercizi, simulatore e monitoraggio nel tempo
- Privacy: trascrizione con un Whisper proprio (senza API di trascrizione di terzi) e prove elaborate sul dispositivo stesso
