---
title: 'Serra Idroponica - Gioco Gestionale'
description: 'Gioco gestionale di una serra idroponica realizzato in Godot 4: semini, controlli pH, EC e temperatura dell''acqua, proteggi le colture da parassiti e maltempo, vendi al mercato e ai clienti della città, assumi aiutanti e cerchi di non fallire. In spagnolo, inglese e italiano.'
location: 'Posadas, Misiones, Argentina'
tags: ['videogioco', 'simulazione', 'gestionale', 'idroponica', 'Godot', 'GDScript', 'i18n']
authors:
  - name: 'MisTec'
    role: 'Design e sviluppo'
---

## Descrizione

Serra Idroponica è un gioco gestionale che mette il giocatore alla guida di una serra idroponica. Semini, controlli il pH, la conducibilità (EC) e la temperatura dell'acqua, proteggi le colture da parassiti e maltempo, raccogli e vendi. Bisogna pagare le spese di ogni settimana e non fallire: se rifornisci l'80 % della città per 91 giorni consecutivi, vinci.

Nasce dalle stesse conoscenze di **Ykarai IoT**, la nostra piattaforma per serre reali: le colture hanno i loro tempi reali e gli intervalli di pH, EC e temperatura sono quelli dell'idroponica vera.

## Come si gioca

### Il Terreno

- Vista del terreno con zone all'aperto, al coperto e indoor, magazzino e semenzaio
- Sistemi idroponici di diversi tipi (NFT, floating system, substrato con irrigazione a goccia) e dimensioni
- Tocchi un sistema e compare un fumetto per misurare, correggere con un tocco e ispezionare
- Si vede scorrere la giornata: le piante crescono e il sole attraversa il terreno

### Clima e Cure

- Previsioni giorno per giorno, gelate, temporali e blackout
- Stazione meteo per zona con storico, previsioni migliori e avviso di funghi
- Controllo del clima al coperto, pannelli solari e batterie
- Parassiti da ispezionare e trattare

### Affari

- Vendita al mercato centrale o ai clienti della città con consegne settimanali
- Aiutanti con orari propri e routine per sistema: misurare e correggere, raccogliere, riseminare, ispezionare e trattare
- Proiezione di cassa a 12 settimane e "Vedi se conviene…", che simula un acquisto su un anno
- Corsi e certificazioni con audit che aprono forniture in città o fanno guadagnare di più

## Stack Tecnico

- **Godot 4** con **GDScript**
- Simulazione separata dall'interfaccia, con test automatici (GdUnit4) e lunghe partite giocate da bot
- Traduzioni con gettext: spagnolo, inglese e italiano, modificabili durante la partita

## Punti di Forza

- Agronomia reale: tempi di coltivazione e intervalli di nutrienti dell'idroponica vera
- Gestione approfondita senza fogli di calcolo: tutto si fa toccando il terreno
- Bilanciamento verificato con partite simulate da bot
