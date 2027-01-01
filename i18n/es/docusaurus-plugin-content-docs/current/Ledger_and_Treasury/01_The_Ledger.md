# El Libro Mayor (The Ledger)

**El Libro Mayor (The Ledger)** es el núcleo de BandMath. Es un sistema de contabilidad de partida doble diseñado específicamente para las complejidades de las bandas en gira.

## El Historial de Transacciones (`Transaction Feed`) y Registro de Movimientos

Toda la actividad financiera vive en tu **Transaction Feed** (segunda pestaña de la barra inferior de Banda). Puedes buscar transacciones por título o filtrar por **`ALL`**, **`INFLOW`**, **`EXPENSE`**, **`MERCH`** o **`TRANSFER`**, además de activar **`Group Daily Sales`** para agrupar los pedidos individuales del puesto de merch en totales diarios limpios.

![Historial de Transacciones](./assets/transaction-feed.png)

Pulsa la pestaña central **`+` (`Add Transaction`)** en la barra inferior para cambiar entre **`EXPENSE`**, **`INCOME`** y **`TRANSFER`**:

### Ingresos (`INCOME`)
Desde pagos nocturnos de salas hasta consumiciones o garantías de concierto—asignados con claridad a **Band Bank**, **Cashbox** o a un miembro de la banda.

![Añadir Ingreso](./assets/add-modify-and-delete-transactions_02.png)

### Gastos (`EXPENSE`)
Gasolina de la furgoneta, hoteles, técnicos de sonido, reparaciones de equipo o comidas en ruta—con opción de adjuntar foto mediante **`+ Add Receipt`** y vista previa instantánea del reparto por persona (**`WHO OWES?`**).

![Añadir Gasto](./assets/add-modify-and-delete-transactions_01.png)

### Transferencias (`TRANSFER`)
Mover dinero entre **Band Bank**, **Cashbox**, **VAT Bank (`VAT RES.`)** o miembros individuales de la banda (por ejemplo, al dotar el fondo inicial de cambio de merch o entregar efectivo tras un bolo).

![Añadir Transferencia](./assets/add-modify-and-delete-transactions_03.png)

### Modificar y Eliminar (`Modify / Delete`)
Cada asiento estándar del libro incluye controles completos de inspección y edición mediante **Modify / Delete** (`SAVE CHANGES` o `DELETE`), para que tus cuentas reflejen siempre la realidad.

![Modificar Transacción](./assets/shared-expenses-credits_01.png)

### Transacciones Recurrentes y Gestor de `RECURRING SCHEDULES` {#recurring-transactions--recurring-schedules-manager}
Deja de volver a introducir cada mes el alquiler del local de ensayo, el renting de la furgoneta, el trastero, el seguro o las suscripciones recurrentes de la banda:
* **Activa `Repeat Transaction`:** Al registrar un **`EXPENSE`**, **`INCOME`** o **`TRANSFER`** en **Add Transaction**, activa **`Repeat Transaction`** y elige una periodicidad: **`Daily`**, **`Weekly`**, **`Every 2 Weeks`**, **`Monthly`**, **`Quarterly`** o **`Yearly`** (con ajuste automático de fin de mes—p. ej., 31 de ene → 28/29 de feb → 31 de mar—y una **Fecha de Fin (`End Date`)** opcional). BandMath registra automáticamente cada movimiento programado en tu Libro Mayor en su fecha de vencimiento.
* **Gestiona Programaciones (`RECURRING SCHEDULES`):** Pulsa **`RECURRING SCHEDULES`** en la cabecera del **Transaction Feed** para ver cada programación activa o pausada junto con su próxima fecha de ejecución. Desde una misma hoja puedes usar **`PAUSE`** / **`RESUME`**, **`EDIT`** para cambiar la frecuencia o fecha de fin, o **`DELETE`** (dejar de repetir, protegido por un diálogo de confirmación específico).
* **Insignia de Recurrencia en los Asientos del Libro:** Las transacciones registradas automáticamente muestran una insignia de recurrencia en **Transaction Detail** y pueden editarse o detenerse sin borrar los asientos históricos del libro mayor.

![Gestor de Programaciones Recurrentes](./assets/recurring-schedules-sheet.png)

## Gastos y Créditos Compartidos

Salir de gira es un trabajo en equipo. Cualquier miembro de la banda puede pagar un gasto y dividirlo entre cualquier combinación de miembros activos (**`Split by`**). Del mismo modo, cualquiera puede aceptar un pago en efectivo de una sala y abonar a toda la banda su parte correspondiente mientras BandMath rastrea con precisión quién tiene la custodia en **Transaction Detail**.

![Detalle de Transacción](./assets/shared-expenses-credits_02.png)

## Liquidación Automatizada de Deudas (`Standings` → `Settle Up`) {#automated-debt-settlement}

Esta es la magia de BandMath. En lugar de crear una red enredada de "quién debe a quién" (p. ej., el batería debe gasolina al cantante, pero el cantante debe fianzas de hotel al guitarrista), BandMath analiza los balances netos de todos en cada cuenta dentro de **Standings**.

Pulsa cualquier fila de miembro o tu banner personal de balance para abrir **`Settle Up`**:
* **Pago de Liquidación Optimizado:** Muestra la única transferencia mínima necesaria (`p. ej. Kika OWES Band Bank €25`) junto a todos los **Balances Directos (Direct Balances)** (`Band Bank`, `Cashbox`, `VAT Bank` y compañeros individuales) más saldos agrupados desplegables.

![Resumen de Settle Up](./assets/automated-debt-settlement_01.png)

* **Registrar un Pago (`Make a payment`):** Pulsa **`RECORD PAYMENT`** para anotar en un toque la fecha, **`Payment From`**, **`Pay to`**, **`Amount`** y **`Payment Method`** (**`Cash`**, **`Card`** o **`Bank Transfer`**).

![Registrar un Pago](./assets/make-payment.png)

## Reparto Avanzado de Beneficios (`The Penny Catcher`)

Cuando un gasto o ingreso se divide entre varios miembros, la división rara vez da números exactos (`€10.00` dividido entre 3 es `€3.33333...`). Nuestro algoritmo propio **[Penny Catcher Algorithm](/es/docs/Ledger_and_Treasury/The_Penny_Catcher)** garantiza que las fracciones de céntimo nunca se pierdan ni se redondeen infinitamente, asegurando que el libro mayor cuadre al céntimo exacto.

## Liquidación de Eventos e Integración con IVA

¿Necesitas liquidar un concierto multibanda, calcular la comisión de merch de una sala o repartir entradas en puerta y gastos comunes? **[The Closing Room](/es/docs/Events_and_Closing_Room/Multi_Band_Closing_Room)** de BandMath gestiona toda la liquidación nocturna dentro de **`DEAL SHEET`** y registra directamente en el Libro Mayor el pago o cuota de gasto exacto de tu banda—permitiendo indicar **`Cash`**, **`Bank Transfer`** o custodia mixta entre **Cashbox**, **Band Bank** o un miembro concreto.

Cuando vendes merch o entradas, la parte fiscal configurada se aparta automáticamente en el **[VAT Bank](/es/docs/Ledger_and_Treasury/The_VAT_Bank)** (`VAT RES.`) para que nunca gastes por error dinero de impuestos adeudado a Hacienda.

![Liquidación de Eventos y Sincronización Contable](./assets/shared-expenses-credits_03.png)
