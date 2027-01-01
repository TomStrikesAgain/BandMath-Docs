# La Caja Física (`Cashbox`)

Al configurar una banda en BandMath, se crea automáticamente una cuenta de sistema permanente conocida como **Cash Box (`Cashbox`)**.

Mientras que **[The Band Bank](/es/docs/Ledger_and_Treasury/The_Band_Bank)** representa el dinero digital en tu cuenta bancaria comercial compartida, **Cash Box** representa los **billetes y monedas físicos reales** guardados dentro de tu caja metálica de merch o bolsa de gira—visible de forma destacada bajo **`BAND TREASURY` → `CASHBOX`** en **Standings**.

:::danger Nunca Crees un `Shadow Profile` para tu Caja Física
Tu **`Cashbox`** integrada es una cuenta de sistema excluida automáticamente de los repartos de gastos y beneficios entre miembros. **Nunca** crees un [Perfil Sombra (Shadow Profile)](/es/docs/Team_Management/Shadow_Profiles) llamado *"Merch Cashbox"*—BandMath trata los Shadow Profiles como miembros humanos, lo que cobraría a tu caja metálica un `1/N` de cada depósito de gasolina y le asignaría parte de los beneficios del merch.
:::

---

## ¿Por Qué Necesitamos una `Cashbox`?

Cuando vendes merch o entradas en puerta en efectivo, ese dinero permanece físicamente dentro de tu caja hasta que se ingresa o reparte:
* Registrar una venta en efectivo directamente a un miembro hace que BandMath asuma que esa persona se guardó el dinero personalmente.
* Seleccionar **`Cashbox`** bajo **`SELECT PAYEE` / `Received by`** mantiene el saldo de la caja aislado de los bolsillos individuales hasta que ingreses o entregues los billetes físicos.

---

## Cómo Usar la `Cashbox`

### 1. Dotar el Cambio Inicial (`The Merch Float`)
Antes de abrir puertas, si una compañera (**Alice**) mete `€100.00` en cambio en la bolsa, abre **Add Transaction (`+`) → `TRANSFER`** y registra **`Alice` → `Cashbox`** por `€100.00`. A Alice se le abona inmediatamente `+€100.00` en **Standings**, y `Cashbox` muestra `€100.00`.

### 2. Cobrar Ventas en Efectivo y Pagar Gastos desde la Caja
* **Ventas en Efectivo:** En **Merch Store** o POS de Puerta, selecciona **`Cash`** → **`Cashbox`**.
* **Gastos en Efectivo:** Al sacar dinero físico de la caja para pagar a personal de carga, técnicos de sonido o peajes, abre **Add Transaction (`+`) → `EXPENSE`** y selecciona **`Paid by: Cashbox`**.

:::note Ley Física: La Caja No Puede Quedar en Negativo (`>= 0`)
Como una caja física no puede contener billetes negativos, BandMath impide que cualquier **Gasto** o **Transferencia** (`Paid by: Cashbox`) supere el saldo vivo de `Cashbox`. Dota primero tu **Merch Float** (`Transfer → Cashbox`) o registra tus ventas en efectivo antes—o elige al miembro de la banda que pagó de su bolsillo.
:::

### 3. Arqueo e Ingreso en Un Toque (`Standings` → `RECONCILE`)
Al terminar la noche (o tras cambiar divisa extranjera en una gira internacional), pulsa **`RECONCILE`** directamente en la tarjeta de **Cashbox** dentro de **Standings** para abrir **`COUNT & RECONCILE PHYSICAL TILL`**:

![Hoja Count & Reconcile Physical Till](./assets/reconcile-cashbox.png)

1. **Introduce `COUNTED CASH VALUE`:** Escribe el efectivo físico exacto contado en la caja (o el importe convertido a tu Moneda Local). BandMath calcula al instante la **Varianza (`Variance`)** (`Balanced`, sobrante o faltante).
2. **Ingresar / Retirar de la Caja (`DEPOSIT ALL`):** Pulsa **`DEPOSIT ALL`** (o introduce un ingreso parcial dejando tu fondo inicial en **`Ending Cashbox Balance (Retained Float)`**) y elige quién recibe la custodia (`Band Bank` o un miembro concreto).
3. **Añade una Nota Opcional y Guarda:** BandMath registra atómicamente la transferencia saliente Y cualquier ajuste de varianza `"FX & Till Reconciliation"` entre los miembros con `Merch cut` en un solo toque.

:::tip ¿De Gira por el Extranjero con Efectivo en Otra Divisa?
Tu **`Cashbox`** integrada actúa también como sobre de moneda extranjera—permitiéndote cobrar artículos en tu Moneda Local mientras recibes billetes en `£ GBP`, `CHF` o `PLN` en el puesto. Lee **[Giras Multidivisa (Multi-Currency Touring)](/docs/Touring_Playbooks/cross-border-touring-one-home-currency)** para conocer las 3 vías de cierre al final de la gira.
:::
