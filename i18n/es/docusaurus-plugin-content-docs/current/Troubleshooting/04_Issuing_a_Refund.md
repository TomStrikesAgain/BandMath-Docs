# Emitir un Reembolso (Devoluciones de Merch y Recibos)

**El Escenario:**
Un fan compra una camiseta después del concierto, se da cuenta de que cogió la talla equivocada y pide devolverla—o necesitas revertir un pedido de merch registrado por error y devolver las prendas al inventario.

## Reembolsos Completos de Merch (`PROCESS REFUND`)

BandMath gestiona automáticamente tanto la devolución a la tarjeta del cliente (si pagó por Stripe) como el ajuste contable y de inventario de tu banda desde **Modify Merch Transaction**:

1. Abre la pestaña **Transaction Feed** y pulsa la entrada original de **Merch Sale** para abrir **Transaction Detail**.
2. Baja y pulsa **`Modify / Delete`** para abrir **Modify Merch Transaction** *(donde también puedes editar directamente la custodia `Received by` y los miembros de `Split by` con `SAVE CHANGES`)*.

![Pantalla Modify Merch Transaction](./assets/modify-merch-transaction.png)

3. Pulsa **`PROCESS REFUND`** al final de la pantalla y confirma **`Confirm Refund`** dentro del diálogo **Process Refund**.

![Hoja de Confirmación Process Refund](./assets/process-refund-sheet.png)

### Qué Hace Automáticamente `PROCESS REFUND`
* **Devoluciones con Tarjeta vía Stripe:** Si el pedido se pagó mediante **Tap to Pay** o **Pay by QR Code**, BandMath lanza un reembolso automático a la tarjeta del cliente a través de Stripe (cubierto limpiamente desde **`Band Bank`**). Para pedidos en efectivo, devuelve el dinero en mano al fan.
* **Reajuste Matemático:** Revierte la transacción de merch y todos los repartos de beneficio entre miembros en **The Ledger** para que los balances vuelvan a su estado normal.
* **Reposición Automática y Analíticas Limpias:** Devuelve automáticamente cada talla reembolsada al inventario de **Merch Warehouse** y elimina el pedido anulado de las estadísticas de ROI y velocidad de venta.

## Reenviar un Recibo al Fan (`Resend Customer Receipt`)

¿Olvidaste pedir el correo del fan en el puesto o escribió mal su dirección? Abre el pedido de merch en **Transaction Feed** y pulsa **`Resend Customer Receipt`** al final de **Transaction Detail**.

## Emitir un Reembolso Parcial

Si solo necesitas devolver parte de un pedido (p. ej., cobraste `€3` de más a un fan por un cartel de precios desactualizado), utiliza tu **Panel de Stripe (Stripe Dashboard)** conectado:
1. Inicia sesión en tu cuenta conectada de Stripe → **Payments**.
2. Abre el pago, haz clic en **Refund** e introduce el importe parcial exacto (`€3.00`).

Para recibos automáticos por email de pagos y reembolsos en Stripe, activa **Customer emails → Successful refunds** en **Stripe Dashboard → Settings → Business settings**. Consulta la [Guía de Reembolsos de Stripe](https://support.stripe.com/questions/how-to-issue-a-refund).
