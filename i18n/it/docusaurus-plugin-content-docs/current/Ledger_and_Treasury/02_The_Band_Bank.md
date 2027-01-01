# La Band Bank

**La Band Bank** è un profilo permanente in BandMath che funge da rappresentazione del tuo conto corrente bancario reale.

BandMath utilizza la **Contabilità Basata su Entità (Entity-Based Accounting)**. Questo significa che non si limita a calcolare una percentuale fissa del saldo bancario complessivo (es. "Alice possiede il 25% del fatturato totale"). Traccia invece la quota individuale di ciascun membro *transazione per transazione*. Di conseguenza, quando del denaro entra nella Band Bank, la Bank ora *deve* a ogni singolo membro la rispettiva quota di quel deposito.

## Come traccia la titolarità

Invece di aspettare fine anno per tagliare una grande torta, BandMath calcola questo debito all'istante. Ogni volta che una vendita merch da 100 $ entra nella Band Bank, il registro annota che la Bank deve ora ai singoli membri della band la loro quota specifica di quei 100 $ (usando l'algoritmo [Penny Catcher](/it/docs/Ledger_and_Treasury/The_Penny_Catcher) per bilanciare perfettamente le frazioni di centesimo).

La Band Bank non è un conto di risparmio in cui il denaro resta fermo all'infinito. Quel denaro appartiene sempre a qualcuno. Poiché agisce unicamente come contenitore che custodisce la liquidità, l'importo esatto che deve a ciascun membro confluisce direttamente nell'algoritmo generale di pareggio debiti di BandMath. In questo modo il saldo della Band Bank diventa semplicemente parte dell'equazione finale di saldo.

Quando arriva il momento di pagare la band a fine tour, ti basta guardare i saldi (Standings) e registrare un **Transfer** dalla Band Bank ai singoli membri per chiudere esattamente quei debiti.

## Mantenerla sincronizzata

Sebbene la Band Bank non sia collegata digitalmente al tuo conto bancario reale, il suo saldo nell'app dovrebbe restare sempre perfettamente sincronizzato con l'importo effettivo di fondi comuni che avete a disposizione.

Questo avviene in due modi:
1. **Accrediti automatici:** quando accetti una vendita merch digitale, i fondi confluiscono automaticamente nel saldo della Band Bank non appena Stripe elabora l'accredito.
2. **Entrate manuali:** quando un locale ti fa un bonifico per un compenso garantito (o qualsiasi altra entrata che arriva direttamente sul conto corrente), la registri manualmente come transazione **Income**. Impostando il destinatario su Band Bank e selezionando i membri attivi nella sezione "Split By", l'app sa che la banca custodisce il denaro, ma lo deve indietro a quei membri specifici.

Trattando la band come un profilo a sé stante, BandMath gestisce con eleganza scenari in cui i fogli di calcolo falliscono — ad esempio usare i fondi comuni della band per pagare un fonico locale, o chiudere i conti della [Cash Box](/it/docs/Ledger_and_Treasury/The_Cash_Box) — mantenendo al contempo i saldi personali di tutti matematicamente perfetti.
