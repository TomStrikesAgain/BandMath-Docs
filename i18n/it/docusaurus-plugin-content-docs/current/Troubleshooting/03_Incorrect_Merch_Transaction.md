# La transazione merch errata

**Lo scenario:** 
Un membro della band aveva fretta al banco merch e ha registrato per sbaglio l'articolo o la taglia sbagliata (ad esempio, ha battuto una maglietta Medium invece di una Large). Si accorge dell'errore qualche minuto dopo e deve sistemarlo.

**La soluzione: correzione manuale dell'inventario**
Che il cliente abbia pagato in contanti o con carta di credito, **non devi eliminare la transazione** se l'importo totale addebitato era corretto. Eliminare in BandMath una transazione pagata con carta di credito non rimborsa automaticamente il tuo processore di pagamento (come Stripe o Square), e non vuoi costringere il cliente a strisciare di nuovo la carta o restituire contanti per un semplice errore di registrazione dell'inventario.

Per correggere l'errore:
1. Lascia intatta la transazione nel Registro contabile. L'importo finanziario coincide perfettamente con il denaro depositato nella tua cassa o sul conto bancario.
2. Un Admin deve aprire la pagina **Merch Inventory** e tenere premuto a lungo sull'articolo.
3. Regola manualmente le quantità di stock per rispecchiare la realtà (es. aggiungi manualmente +1 allo stock della maglietta Medium e sottrai -1 allo stock della maglietta Large).

Questo corregge immediatamente i conteggi dell'inventario fisico per il resto del tour senza creare una scia disordinata di transazioni eliminate nel tuo registro finanziario.
