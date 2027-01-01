# Localización y Moneda

Como BandMath está creado para bandas y organizadores de gira por todo el mundo, cada espacio de trabajo da formato limpio a tus importes en tu moneda mientras ofrece a usuarios con varios roles cambio instantáneo de espacio de trabajo.

## Configurar y Cambiar tu Moneda Base (`Base Currency` / `Home Currency`)

BandMath admite 13 monedas decimales (`EUR €`, `USD $`, `GBP £`, `CAD CA$`, `MXN MX$`, `AUD A$`, `NZD NZ$`, `CHF`, `PLN zł`, `CZK Kč`, `SEK`, `NOK`, `DKK`):
* **Espacios de Banda (`Artist / Band`):** Elige tu **Moneda Local (`Home Currency`)** al [crear tu espacio de banda](../Getting_Started/01_Creating_a_Band.md) o ajústala en **`Menu (≡)` → `Settings` → `BAND SETTINGS`**.
* **Espacios de `Promoter`, `Venue` y `Tour Manager`:** Los nuevos espacios de `Promoter`, `Venue` y `Tour Manager` usan **`EUR (€)`** por defecto al registrarse. Para cambiar tu **`Base Currency`**, abre **`Menu (≡)` → `Settings` → `PROMOTER SETTINGS` / `VENUE SETTINGS`** y selecciona tu moneda antes de registrar el primer evento o transacción.

:::note Bloqueo Permanente de Moneda Local (`BASE CURRENCY 🔒 LOCKED`)
Justo después de crear un espacio vacío, puedes revisar tu moneda en Ajustes. Sin embargo, **en cuanto tu espacio registra cualquier transacción, pedido o evento, tu Moneda Local se bloquea permanentemente (`LOCKED`)** para que liquidaciones históricas, valoraciones de coste de inventario (COGS) y pagos de Stripe nunca se corrompan por un cambio de divisa a mitad de gira.

**BandMath no mantiene sublibros multidivisa:** todas las cifras contables operan `1:1` en tu Moneda Local bloqueada. Cuando cruces fronteras, consulta **[Giras Multidivisa (Multi-Currency Touring)](/docs/Touring_Playbooks/cross-border-touring-one-home-currency)**.
:::

## Formato de Entrada de Moneda

BandMath formatea automáticamente tus campos numéricos y métricas usando el símbolo de tu Moneda Local bloqueada (por ejemplo, rellenando `€` en **Add Transaction** y en las casillas de coste/venta de **Merch Warehouse → `ADD STOCK`**) para evitar errores al introducir datos en camerinos oscuros.

![Formato de Moneda en Merch Warehouse](./assets/currency-formatting.png)

## Ajustes Unificados (`BAND` / `VENUE SETTINGS` vs. `USER SETTINGS`) y `Switch Workspace`

Abre el **Menú Lateral (`≡`)** arriba a la derecha:
* **Cambiar de Espacio en Cualquier Momento (`Switch Workspace`):** Salta al instante entre múltiples perfiles de **Artist (Band)**, **Promoter**, **Venue** y **Tour Manager** bajo un único inicio de sesión.
* **Settings → `BAND SETTINGS` / `VENUE SETTINGS`:** Gestiona datos de la organización (incluido tu **Band Logo** opcional para los PDFs de Setlist), **`Current Roster`**, **`Financial Settings`** (**`Base Currency`** y **`DEFAULT TAX RATE (%)`**—disponible para **todas las bandas en el plan Free** además de las Cuentas de Comercio de pago), **Stripe Payouts** *(Merchant Account)* y exportaciones **`Ledger CSV` / `Fan Emails`**.
* **Settings → `USER SETTINGS`:** Consulta **`STAFF / DOOR DEVICE ASSIGNMENT` (`JOIN ORGANIZATION WITH TILL CODE`)**, gestiona tu correo electrónico, lee los **Terms of Service** y **Privacy Policy**, vuelve a ver la **App Orientation Guide** o inicia **Delete Account**.
* **Support:** Envía mensajes y adjunta capturas de pantalla directamente a nuestro equipo desde dentro de la app.

## Idiomas y Países con Cobertura Completa

La aplicación, los portales web, el checkout para fans y la Base de Conocimientos de BandMath están totalmente localizados en **6 idiomas**: **English (`EN`)**, **Français (`FR`)**, **Español (`ES`)**, **Deutsch (`DE`)**, **Polski (`PL`)** e **Italiano (`IT`)**.

Las cuentas comerciales completas de Stripe (Tap to Pay, códigos QR de Stripe y venta de entradas online) son compatibles en **37 países**: **Estados Unidos (`US`)**, **Canadá (`CA`)**, **México (`MX`)**, los **29 países de la UE/EEE**, **Reino Unido (`UK`)**, **Suiza (`CH`)**, **Australia (`AU`)** y **Nueva Zelanda (`NZ`)** *(Brasil, Chile y Argentina no están disponibles actualmente)*.
