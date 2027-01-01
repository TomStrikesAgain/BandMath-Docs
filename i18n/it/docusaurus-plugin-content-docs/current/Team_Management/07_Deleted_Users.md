# Utenti eliminati

In base alle normative sulla privacy come GDPR e CCPA, gli utenti hanno il diritto di eliminare i propri account personali e i propri dati personali. Tuttavia, in un registro contabile in partita doppia come BandMath, eliminare fisicamente il record di un membro romperebbe ogni ricevuta storica e ogni ripartizione a cui ha partecipato, mandando fuori quadratura la contabilità della band.

BandMath risolve questo problema in modo pulito tramite l'**Anonimizzazione del profilo** combinata con la **Protezione della titolarità dell'unico Admin**.

## 1. Risolvere la titolarità della band prima dell'eliminazione (`RESOLVE BAND OWNERSHIP`)

Da **`Menu (≡)` → `Settings` → `USER SETTINGS` → `Delete Account`**, BandMath verifica se sei attualmente l'**unico Admin** di qualche workspace band attivo che ha ancora altri membri:

![Protezione Resolve Band Ownership](./assets/delete-account-guard.png)

* Se sei l'unico Admin di una band condivisa, BandMath mette in pausa l'eliminazione con **`RESOLVE BAND OWNERSHIP`** e ti chiede prima di **promuovere un altro membro ad Admin** dentro `BAND SETTINGS` → `Current Roster` oppure di **eliminare il workspace della band** (`Delete Band Forever`).

## 2. Anonimizzazione del profilo (`"Deleted User"`)

Una volta risolta la titolarità della band e confermata l'eliminazione, BandMath cancella tutte le informazioni di identificazione personale (PII):
* Il tuo nome visualizzato sui registri passati della band diventa **`"Deleted User"`**.
* Il tuo `user_id` di autenticazione, indirizzo email e collegamento di login personale vengono rimossi in modo permanente.
* Il tuo slot membro viene contrassegnato come inattivo (`Active = false`, `Merch cut = false`) così vieni escluso da tutte le ripartizioni e vendite future.

## 3. Preservare l'integrità matematica

Poiché le righe storiche del registro mantengono il riferimento al segnaposto anonimizzato, ogni ricevuta della benzina, chiusura di show e pagamento dei tour precedenti resta quadrato al 100% per i tuoi ex compagni di band.

:::note Lasciare una band vs. eliminare l'intero account
Se stai semplicemente lasciando una band (o concludendo un tour come turnista) e vuoi mantenere intatti il tuo login BandMath e le altre band, tocca **`Leave This Band`** in fondo a `BAND SETTINGS` invece di eliminare il tuo account. Consulta [Admin e Membri](/it/docs/Team_Management/Admins_vs_Members).
:::
