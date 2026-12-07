---
title: 'Theia - Telecamera da calcio con IA'
description: 'Telecamera da calcio con IA: a partire da una panoramica dell''intero campo genera una telecamera virtuale che segue l''azione, con un rilevatore del pallone proprietario. Produce sintesi, clip verticali e report per l''allenatore.'
location: 'Posadas, Misiones, Argentina'
tags: ['visione artificiale', 'sport', 'calcio', 'rilevamento di oggetti', 'rf-detr', 'python', 'gpu', 'video']
authors:
  - name: 'MisTec'
    role: 'Ricerca e sviluppo'
---

## Descrizione

Theia è una telecamera da calcio con intelligenza artificiale pensata per i club. L'idea è riprendere l'intera partita con due telecamere fisse, unirle in una panoramica di tutto il campo e, da lì, generare automaticamente un'inquadratura da "telecamera virtuale" che segue l'azione come farebbe un cameraman, senza operatore.

Il progetto è nella sua prima fase. Il nucleo funziona già dall'inizio alla fine su video panoramico: rileva il pallone, ne ricostruisce il percorso e produce un'inquadratura credibile, insieme a materiale pronto da condividere. Il prossimo passo è lo stitching proprietario delle due telecamere e il collaudo con partite riprese su campi reali.

## Come funziona

1. **Rilevamento del pallone** con un modello proprietario addestrato su RF-DETR (licenza Apache), esportato in ONNX/TensorRT per girare su GPU.
2. **Verificatore dei candidati** che scarta i falsi positivi tipici (scarpini, calzettoni, teste).
3. **Percorso del pallone**: a partire dai candidati di ogni fotogramma si calcola il percorso più probabile, colmando le brevi lacune e scartando i salti impossibili.
4. **Regista della telecamera virtuale**: segue il pallone e l'azione, anticipa il gioco, ammorbidisce il movimento e limita velocità e accelerazione perché l'inquadratura risulti naturale.
5. **Calibrazione del campo** a partire dalle linee dipinte, in modo automatico o tramite una pagina guidata con pochi clic, per lavorare in metri reali di campo.

## Cosa produce

- **Video con telecamera virtuale** in 16:9, con minimappa e tabellone sovrimpressi
- **Clip verticali 9:16** per i social, con un'inquadratura più stretta sul pallone
- **Sintesi automatica** con i momenti salienti (azioni offensive verso la porta, calci piazzati e gol)
- **Replay al rallentatore** dei gol
- **Report per l'allenatore**: tempo del pallone in ogni terzo di campo, ingressi in area per lato e mappa di calore
- **Pagina per segnare i gol** fotogramma per fotogramma e comporre la sintesi a partire da essi

## Dettagli tecnici

- **Python** con CLI propria (`theia`) ed esperimenti riproducibili
- **RF-DETR** per il rilevatore proprietario; addestramento su GPU remota (Kaggle, RunPod)
- **TensorRT fp16** e batch dinamico per l'analisi di partite intere su GPU
- Elaborazione di qualsiasi video con un solo comando: calibrazione, analisi, percorso, sintesi, verticale e report
- Super-risoluzione opzionale per le inquadrature strette
- Valutazione sistematica su un dataset pubblico annotato (SoccerTrack v2), con partite riservate esclusivamente al test
- Codice proprietario o con licenze permissive, così che il prodotto possa essere chiuso

## Elementi distintivi

- Modello di rilevamento proprietario, senza dipendere da motori con licenze restrittive
- Riprese in stile televisivo senza cameraman, a partire da telecamere fisse
- Materiale pronto da condividere (sintesi e clip verticali) oltre alla partita completa
- Dati per lo staff tecnico a partire dallo stesso video
- Sviluppo guidato dalle metriche: ogni modifica viene misurata prima di essere adottata
