# La correzione retroattiva dell'IVA

**Lo scenario:** 
Una band registra un'intera serata di transazioni merch usando il sistema Point-of-Sale. A fine serata, si accorge che l'aliquota fiscale della band era impostata in modo errato. Di conseguenza, la `VAT Bank` (Banca IVA) ha raccolto troppo o troppo poco dal montepremi dei profitti attraverso decine di transazioni.

**L'incubo:** 
In un foglio di calcolo tradizionale, la band dovrebbe modificare manualmente ogni singola riga e ricalcolare la quota per ciascun membro del gruppo.

**La soluzione BandMath ("La grande rettifica"):**
Le band non devono eliminare nemmeno una transazione né toccare l'inventario del merch. Grazie all'algoritmo di instradamento in partita doppia, possono sistemare l'intera serata in pochi secondi con una sola transazione manuale.

Per prima cosa, calcola la differenza totale (es. "Abbiamo accantonato $100 per le tasse, ma avrebbero dovuto essere $150. Mancano $50").

### Scenario A: L'IVA era troppo BASSA (mancano $50)
Se alla band mancano $50 di imposte, significa che i membri della band hanno intascato per sbaglio $50 di profitto che spettano di diritto allo Stato.
1. Vai al registro contabile e clicca su **Add Transaction** (Aggiungi transazione).
2. Crea una **Spesa (Expense)** manuale di **$50** e intitolala "VAT Correction".
3. Imposta il campo "Paid By" su **VAT Bank**.

*Risultato:* L'algoritmo registra immediatamente che la VAT Bank ha coperto una spesa di $50 per il gruppo. Deduce automaticamente la rispettiva quota dai saldi di ciascun membro attivo e instrada quel denaro direttamente nel saldo della VAT Bank.

### Scenario B: L'IVA era troppo ALTA (versati $50 in eccesso)
Se la VAT Bank ha trattenuto per sbaglio $50 in più, significa che la VAT Bank sta custodendo $50 di profitto che spetta di diritto alla band.
1. Vai al registro contabile e clicca su **Add Transaction** (Aggiungi transazione).
2. Crea un'**Entrata (Income)** manuale di **$50** e intitolala "VAT Refund".
3. Imposta il campo "Collected By" su **VAT Bank**.

*Risultato:* L'algoritmo vede che la VAT Bank ha appena incassato $50 di entrate della band. Costringe immediatamente la VAT Bank a restituire quel denaro e lo distribuisce equamente nei saldi dei membri della band.
