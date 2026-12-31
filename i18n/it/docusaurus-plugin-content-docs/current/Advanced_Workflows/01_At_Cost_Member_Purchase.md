# L'acquisto "al costo" da parte di un membro

**Lo scenario:** 
Un membro della band vuole comprare una delle magliette del gruppo per sé, ma vuole pagare solo il costo all'ingrosso (ad esempio, la maglietta costa $5 da stampare, ma viene venduta al pubblico a $25). Vuole prendere la maglietta, assicurarsi che l'inventario resti preciso e rimborsare correttamente il resto della band per il costo di produzione.

**L'incubo:** 
In un foglio di calcolo dovresti scalare manualmente l'inventario, calcolare il costo unitario e poi inserire in qualche modo un debito di $5 per quel membro specifico senza gonfiare i ricavi lordi delle vendite al dettaglio.

**La soluzione BandMath (il checkout POS "Al costo"):**
Poiché BandMath gestisce l'inventario e la contabilità in partita doppia in modo automatico, questa operazione si registra esattamente come una normale vendita a un fan, ma usando il selettore integrato "Al costo".

1. Vai al **Point of Sale (POS)** e aggiungi la maglietta al carrello.
2. Sotto il totale del merch, sposta il selettore del prezzo da **Retail** (Prezzo al pubblico) ad **At Cost** (Al costo). Il totale del carrello si ridurrà automaticamente fino a coincidere esattamente con il costo all'ingrosso degli articoli.
3. Tocca **Cash** (Contanti), assicurati che il membro della band attivo sia impostato sulla persona che prende la maglietta e tocca **Go!** per completare l'operazione.
*Nota: non è necessario alcun passaggio fisico di denaro.*

![Selettore Al costo nel POS](./assets/pos-at-cost-toggle.png)

**Perché funziona alla perfezione:**
* **Inventario e analisi:** Il sistema POS scala automaticamente la maglietta dall'inventario e registra la vendita a $5. Questo garantisce che il ROI e i margini di profitto nell'Analizzatore Vendite restino precisi al 100% (non sembrerà che una maglietta sia andata "persa" o rubata).
* **Instradamento del regolamento:** L'algoritmo registra che il membro della band ha "incassato" $5 in contanti. Poiché nella cassa non è stato messo alcun denaro fisico, quel membro sta trattenendo personalmente i $5. L'algoritmo suddividerà automaticamente quei $5 di ricavo tra tutti i membri della band: in pratica, il membro "dovrà" al resto del gruppo la loro quota, rimborsando perfettamente la band per il costo della maglietta!
