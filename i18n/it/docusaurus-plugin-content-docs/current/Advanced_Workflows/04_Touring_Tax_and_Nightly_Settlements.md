---
sidebar_position: 4
sidebar_label: Tasse in tour e regolamenti serali
---

# Tasse sui tour dal vivo, IVA sui biglietti e regolamenti serali (UE e USA)

Quando si accendono le luci dopo il bis e tutti si ritrovano nel backstage per chiudere i conti della serata, il modo più veloce con cui una band, un promoter o un locale può perdere soldi per sbaglio è dividere gli incassi **lordi** senza prima scorporare le imposte sui consumi.

Che si tratti di **IVA (Value-Added Tax / VAT)** nell'Unione Europea e nel Regno Unito o di **Sales Tax** tra i vari stati negli Stati Uniti, le imposte riscosse dai fan all'ingresso o al banco merch **non** sono ricavi dello show: sono soldi tenuti in deposito per lo Stato.

Questa guida spiega come funzionano nella realtà le tasse sui concerti dal vivo in Europa e Nord America, perché l'aliquota sui biglietti e quella sul merch non sono quasi mai uguali, e come il **Modello Fiscale a Due Livelli (Two-Tier Tax Model)** di BandMath protegge ogni band, tour manager e locale al tavolo di chiusura.

---

## 1. Perché le tasse contano al tavolo di chiusura di fine serata

Ogni biglietto o maglietta venduta a un fan in una giurisdizione imponibile include una quota dovuta all'autorità fiscale. Per trovare il vero **Ricavo Netto (Net Revenue)** da una vendita con imposta inclusa, si divide il prezzo lordo per `1 + Aliquota Fiscale`:

```text
Net Revenue = Gross Receipts / (1 + Tax Rate)
Tax Set-Aside = Gross Receipts - Net Revenue
```

### La trappola della "ripartizione sul lordo"

Immagina che un locale incassi **€5,350** dalla vendita di biglietti in un paese con **IVA sui biglietti al 7%** (`€5,000` di Ricavo Netto + `€350` di IVA):
* **Se dividi il Lordo (`80% / 20%` di €5,350):** La band esce con €4,280 e il locale tiene €1,070. A fine trimestre, il locale (in quanto esercente titolare che ha incassato quelle vendite) deve comunque versare allo Stato tutti i **€350** di IVA — restando con soli €720 (`14.4%` invece del `20%`).
* **Se dividi il Netto (`80% / 20%` dopo aver scorporato il 7% di IVA):** L'accantonamento fiscale di **€350** resta all'esercente che ha processato i biglietti così da poterlo versare allo Stato. Il restante **Montepremi Netto Biglietti di €5,000** viene diviso in modo pulito: **€4,000** alla band e **€1,000** al locale.

### Percentuali del locale sul merch (`15%–25%`)

La stessa identica regola si applica quando un locale trattiene una percentuale sulle vendite di merchandise di una band (il cosiddetto "venue merch cut" o "hall fee"):
* Poiché la band è l'esercente titolare del proprio **Stand Merch**, è legalmente responsabile del versamento dell'IVA o della sales tax su ogni maglietta venduta, oltre ad assorbire eventuali commissioni Stripe sulle carte.
* La prassi standard del settore calcola la commissione merch del locale **al netto delle imposte e delle commissioni sulle carte**. Altrimenti, la band pagherebbe al locale una commissione del 20% su soldi delle tasse che appartengono allo Stato e su commissioni già trattenute da Stripe!

:::tip
In BandMath, ogni calcolo di regolamento — sia per i **Pool Biglietti** sia per le **Percentuali Merch del Locale** — scorpora automaticamente per prima cosa l'accantonamento fiscale applicabile e le commissioni sulle carte, garantendo che né la band né il locale paghino mai commissioni sulle tasse statali.
:::

---

## 2. Come funzionano le tasse in tour nell'Unione Europea (UE e Regno Unito)

Secondo la normativa IVA dell'UE, i concerti dal vivo e le vendite di merchandise in presenza seguono la **regola del luogo di prestazione/cessione (Place of Supply Rule)**: sia gli ingressi agli eventi (biglietti) sia i beni fisici venduti ai fan sul posto (merch) sono tassati alle aliquote del paese in cui si trova fisicamente il locale.

Quando si fa un tour in Europa, due realtà fiscali fondamentali influenzano quasi ogni chiusura serale:

### Sfumatura UE cruciale #1: IVA sui biglietti ≠ IVA sul merch

Quasi ogni Stato membro dell'UE tratta l'ingresso ai concerti dal vivo come un'attività culturale tutelata con un'**aliquota IVA ridotta**, mentre tassa il merchandise fisico (magliette, felpe, vinili, cappellini) all'**aliquota ordinaria sui beni**:

| Paese | IVA biglietti concerti (Aliquota culturale ridotta) | IVA merch fisico (Aliquota ordinaria beni) |
| :--- | :--- | :--- |
| **Germania** | `7%` | `19%` |
| **Francia** | `5.5%` *(o `2.1%` per le prime repliche idonee)* | `20%` |
| **Paesi Bassi** | `9%` | `21%` |
| **Belgio** | `6%` | `21%` |
| **Spagna** | `10%` | `21%` |
| **Austria** | `13%` | `20%` |
| **Polonia** | `8%` | `23%` |

A causa di questo divario, una singola "Aliquota Fiscale dello Show" non potrà mai regolare correttamente sia il botteghino sia il banco merch in Europa.

### Sfumatura UE cruciale #2: Headliner con partita IVA vs. gruppi spalla esenti IVA (`0%` PMI)

In una serata con più band sullo stesso identico palco, gruppi diversi hanno spesso regimi fiscali legali completamente differenti:
* **Artisti in tour e locali con partita IVA:** Le band affermate e i locali registrati ai fini IVA devono scorporare il `19%–21%` di IVA dalle proprie vendite merch.
* **Band indie e di supporto esenti IVA (`0%`):** Le band emergenti che operano sotto il regime di franchigia per piccole imprese del proprio paese (come il *Kleinunternehmerregelung* tedesco, la *Franchise en base de TVA* francese o il **Regime transfrontaliero PMI UE**) sono legalmente **esenti IVA (`0%`)**. Non applicano l'IVA sul proprio merch e non possono detrarre l'IVA sugli acquisti.

Se una Closing Room imponesse un'aliquota fissa del `20%` sul merch a un gruppo spalla esente IVA, ridurrebbe artificialmente il suo netto merch prima di calcolare la quota del locale. Al contrario, se imponesse lo `0%` a un headliner con partita IVA, l'headliner pagherebbe in eccesso la quota del locale attingendo al proprio debito IVA.

---

## 3. Come funziona la Sales Tax in tour negli Stati Uniti

Negli Stati Uniti non esiste un'IVA federale. Le vendite al dettaglio sono invece regolate dalle **Sales Tax** statali, di contea e municipali (oltre alle imposte locali su **Admissions / Amusement** applicate ai biglietti in alcune città e stati).

### Nesso di presenza fisica in tour (Physical Presence Nexus)

Quando la tua band allestisce un banco merch dentro un locale in un altro stato, vendere beni fisici di persona crea generalmente un **nesso di presenza fisica** temporaneo in quella giurisdizione per la sera dello show:
* **Variazioni locali dell'aliquota:** Uno show del martedì sera ad Austin, Texas (`8.25%` di sales tax combinata stato + città) ha un'aliquota completamente diversa rispetto a uno show del giovedì sera a Portland, Oregon (`0%` di sales tax statale).
* **Esenzioni specifiche per prodotto:** Alcuni stati USA esentano i capi d'abbigliamento quotidiani (come T-shirt e felpe) sotto una certa soglia di prezzo, pur continuando a tassare vinili, poster e accessori (ad esempio Pennsylvania, New Jersey, Massachusetts e New York sotto i `$110`).

### Prezzi tondi con tassa inclusa al banco merch

Nessuna band vuole dare il resto in monetine in un club buio perché una T-shirt da `$30` risulta `$32.48` con le tasse. Le band in tour negli USA prezzano il proprio merch con cifre pulite, tonde e **comprensive di tasse** (`$30 T-Shirt`, `$40 Vinyl`).

Durante lo show, i fan pagano cifre tonde. A fine serata, BandMath usa il calcolo a tassa inclusa (`$30 / 1.0825 = $27.71 Netto`, `$2.29 Accantonamento Fiscale`) per inviare l'esatta quota fiscale nella tua [Banca IVA](../Team_Management/06_The_VAT_Bank.md) e calcolare la percentuale merch del locale esclusivamente sui `$27.71` di ricavo netto.

---

## 4. Come BandMath modella tutto in modo pulito: trasparenza a due livelli

Per supportare sia le regole UE su IVA ridotta per i biglietti / ordinaria per il merch sia le serate multi-band con regimi fiscali misti, BandMath separa la tassazione dello show in due livelli trasparenti e indipendenti:

### Livello 1: Aliquota Fiscale Biglietti dell'Evento standardizzata

La tassa sui biglietti si applica all'ingresso a un evento specifico in un locale specifico, quindi è standardizzata su tutto lo show:
1. **Impostata in partenza sull'Evento:** L'organizzatore dell'evento (Locale, Tour Manager o Band organizzatrice) imposta la **Event Ticket Tax Rate** quando crea o modifica l'evento.
2. **Visibile nell'intestazione dell'Evento:** Ogni partecipante in cartellone può vedere il badge dell'aliquota biglietti attiva (es. **`[ TICKET TAX 7% ]`**) direttamente nell'Event Header, e l'organizzatore può regolarla prima di bloccare il regolamento finale.
3. **Protegge ogni addetto all'incasso biglietti:** Ogni biglietto venduto per quell'evento — che sia una prevendita online o un biglietto alla porta registrato in contanti o con Tap to Pay dal Locale, dal Tour Manager o da qualsiasi Band — utilizza quella singola **Event Ticket Tax Rate** concordata. Chi ha processato la vendita del biglietto trattiene l'esatto accantonamento fiscale nel proprio conto così da non trovarsi mai scoperto al momento della dichiarazione dei redditi/IVA, mentre il **Montepremi Netto Biglietti** confluisce nella Closing Room per la ripartizione.

### Livello 2: Aliquota Fiscale Merch per singola band con trasparenza sul Deal Sheet

Poiché ogni band è l'esercente legale titolare del proprio merchandise, ciascuna band controlla la propria **Merch Tax Rate** nelle Impostazioni della Band (o direttamente dalla propria scheda **Show Call Sheet**):
1. **Instradamento automatico nella Banca IVA:** Ogni volta che una band vende merch nello **Stand Merch** durante uno show, l'aliquota Merch Tax configurata accantona automaticamente il debito fiscale nella [Banca IVA](../Team_Management/06_The_VAT_Bank.md) della band in **Standings**.
2. **Trasparenza su Call Sheet e Deal Sheet:** In una Closing Room con più band, un locale o promoter non dovrebbe mai dover indovinare perché due band con vendite lorde di merch simili abbiano importi netti diversi. BandMath stampa l'aliquota Merch Tax dichiarata da ciascuna band direttamente su:
   * La loro **Show Call Sheet Info Card** (visibile al Closing Officer e alla band).
   * Ogni voce di percentuale merch nel **Deal Sheet** — mostrando il calcolo esatto in bella vista (ad esempio, `15% of €228.77 (Net of 19% VAT & Stripe)` per un headliner con partita IVA, oppure `15% of €142.50 (0% VAT · Net of Stripe)` per un gruppo spalla esente IVA).

:::note
Devi cambiare l'aliquota fiscale Merch della tua band quando attraversi un confine in tour? Aggiorna l'aliquota fiscale nelle **Impostazioni della Band** prima di aprire lo Stand Merch per la serata, e BandMath applicherà la nuova aliquota alle vendite e al Deal Sheet di quella notte senza modificare nessuno dei tuoi show precedenti!
:::
