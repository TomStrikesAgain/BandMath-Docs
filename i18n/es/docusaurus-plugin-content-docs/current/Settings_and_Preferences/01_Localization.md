# Localización y Moneda

Como BandMath está creado para bandas y organizadores de gira por todo el mundo, cada espacio de trabajo da formato limpio a tus importes en tu moneda mientras ofrece a usuarios con varios roles cambio instantáneo de espacio de trabajo.

## Configurar tu Moneda Local (`Home Currency`)

Al [crear tu espacio de banda](../Getting_Started/01_Creating_a_Band.md) (o tu espacio de `Promoter` / `Venue` / `Tour Manager`), eliges tu **Moneda Local (`Home Currency`)** entre las 12 monedas decimales compatibles de BandMath (`EUR €`, `USD $`, `GBP £`, `CAD CA$`, `AUD A$`, `NZD NZ$`, `CHF`, `PLN zł`, `CZK Kč`, `SEK`, `NOK`, `DKK`).

:::note Bloqueo Permanente de Moneda Local (`BASE CURRENCY 🔒 LOCKED`)
Justo después de crear un espacio vacío, puedes revisar tu moneda en Ajustes. Sin embargo, **en cuanto tu espacio registra cualquier transacción, pedido o evento, tu Moneda Local se bloquea permanentemente (`LOCKED`)** para que liquidaciones históricas, valoraciones de coste de inventario (COGS) y pagos de Stripe nunca se corrompan por un cambio de divisa a mitad de gira.

**BandMath no mantiene sublibros multidivisa:** todas las cifras contables operan `1:1` en tu Moneda Local bloqueada. Cuando cruces fronteras, consulta **[Giras Multidivisa (Multi-Currency Touring)](../Advanced_Workflows/02_Multi_Currency_Touring.md)**.
:::

## Formato de Entrada de Moneda

BandMath formatea automáticamente tus campos numéricos y métricas usando el símbolo de tu Moneda Local bloqueada (por ejemplo, rellenando `€` en **Add Transaction** y en las casillas de coste/venta de **Merch Warehouse → `ADD STOCK`**) para evitar errores al introducir datos en camerinos oscuros.

![Formato de Moneda en Merch Warehouse](./assets/currency-formatting.png)

## Ajustes Unificados (`BAND` / `VENUE SETTINGS` vs. `USER SETTINGS`) y `Switch Workspace`

Abre el **Menú Lateral (`≡`)** arriba a la derecha:
* **Cambiar de Espacio en Cualquier Momento (`Switch Workspace`):** Salta al instante entre múltiples perfiles de **Artist (Band)**, **Promoter**, **Venue** y **Tour Manager** bajo un único inicio de sesión.
* **Settings → `BAND SETTINGS` / `VENUE SETTINGS`:** Gestiona datos de la organización, **`Current Roster`**, **`DEFAULT TAX RATE (%)`**, **Stripe Payouts** y exportaciones **`Ledger CSV` / `Fan Emails`**.
* **Settings → `USER SETTINGS`:** Consulta **`STAFF / DOOR DEVICE ASSIGNMENT` (`JOIN ORGANIZATION WITH TILL CODE`)**, gestiona tu correo electrónico, lee los **Terms of Service** y **Privacy Policy**, vuelve a ver la **App Orientation Guide** o inicia **Delete Account**.
* **Support:** Envía mensajes y adjunta capturas de pantalla directamente a nuestro equipo desde dentro de la app.
