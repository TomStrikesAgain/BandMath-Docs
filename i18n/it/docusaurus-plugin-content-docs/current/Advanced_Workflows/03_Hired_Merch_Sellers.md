# Lavorare con venditori merch assunti

Se la tua band assume spesso personale locale pagato a ore per vendere il merchandise ai concerti, può sembrare complicato tracciare le loro casse contanti e le vendite con carta di credito. Tuttavia, puoi monitorare perfettamente la custodia dei loro contanti senza dover invitare lavoratori temporanei nel tuo workspace BandMath usando i loro numeri di telefono o indirizzi email personali.

Consigliamo invece di configurare account generici dedicati chiamati "Merch Station".

## 1. Creare account generici

Anziché invitare la singola persona, un Admin può creare un **Profilo Attivo** generico per il banco merch.

1. Crea un indirizzo email fittizio o usa un alias della band (es. `merch1@yourband.com`).
2. Genera un codice invito dalla pagina **Band Settings** per un nuovo membro chiamato "Merch Station 1".
3. Scarica l'app BandMath sull'iPad o sul dispositivo mobile dedicato al merch.
4. Usa l'email fittizia per creare un account e unisciti alla band usando il codice invito.
5. Ora il dispositivo può rimanere connesso in modo permanente a questo account generico.

:::tip

Se gestisci più banchi merch in locali grandi, puoi creare "Merch Station 2", "Merch Station 3", ecc., ciascuno con il proprio dispositivo.

:::

## 2. Lavorare al banco (POS)

Durante lo show, il venditore assunto utilizza il POS sul proprio dispositivo dedicato esattamente come qualsiasi altro membro della band.

* **Vendite in contanti:** Quando il venditore registra una vendita in contanti, BandMath attribuisce automaticamente quel denaro al profilo "Merch Station 1". Nel registro contabile, Merch Station 1 ora "deve" quei contanti alla band perché li custodisce fisicamente nella propria cassa.
* **Vendite con carta di credito:** Quando registra una vendita con carta, il denaro va direttamente alla tua Band Bank (o al conto Stripe/bancario collegato). Le transazioni con carta di credito non influiscono sul saldo fisico dei contanti del venditore in BandMath.

## 3. Consegna dei contanti a fine serata

A fine serata è il momento di riconciliare la cassa e ritirare i contanti. Il registro di BandMath mostrerà esattamente quanti contanti dovrebbe avere in mano "Merch Station 1" in base alle sue vendite in contanti.

1. Il venditore assunto conta la propria cassa e consegna fisicamente i contanti a un membro della band o al Tour Manager.
2. In BandMath, registra una transazione di **Trasferimento (Transfer)**:
   * **Who Paid (Chi ha pagato):** Merch Station 1
   * **Who Owes (Chi riceve/deve):** Tour Manager (o chiunque abbia preso i contanti)
   * **Amount (Importo):** Il totale dei contanti consegnati (es. $500)
3. **La magia:** Questa operazione azzera istantaneamente il saldo della Merch Station (non deve più nulla alla band) e trasferisce la custodia di quei contanti al Tour Manager, che ora è responsabile di depositarli o custodirli al sicuro!

:::note

Poiché i venditori assunti vengono pagati separatamente (ad es. a ore tramite un successivo compenso o busta paga), la loro retribuzione è completamente separata dalla riconciliazione serale della cassa merch. Quando li pagherai, ti basterà registrare il pagamento come una normale Spesa (Expense) pagata dalla Band Bank!

:::
