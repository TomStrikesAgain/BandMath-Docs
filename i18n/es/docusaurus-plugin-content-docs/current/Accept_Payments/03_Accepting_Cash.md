# Aceptar Efectivo (`Cash`)

El sistema de gestión de efectivo de BandMath se basa en la **Custodia de Efectivo (Cash Custody)**. Como BandMath rastrea cada céntimo que gana tu banda, promotora, sala o gira, registra exactamente quién tiene los billetes físicos en su poder al final de la noche para que los balances cuadren siempre.

## Cómo Aceptar un Pago en Efectivo

Cuando un fan paga con billetes físicos en el puesto de merch o en taquilla:
1. Prepara el pedido en **Merch Store** (o pulsa **Add Ticket** en el POS de puerta) y abre **`SHOPPING CART`**.
2. Selecciona **`Cash`** bajo **`Payment Method`**.
3. **Asigna la Custodia (`SELECT PAYEE` / `Who received it?`):** Elige **`Cashbox`** (la caja física compartida de merch/puerta) o el miembro concreto de la banda que guarda físicamente los billetes.
4. Mete el dinero en la caja o en tu bolsillo y pulsa para completar el pedido.

![Selector de Beneficiario y Custodia de Efectivo](./assets/cash-custody-selector.png)

## Cómo Gestiona el Libro Mayor la Custodia de Efectivo

Cuando asignas efectivo a un miembro de la banda (p. ej., `James`), BandMath registra que James tiene efectivo de la banda—o si se asigna a **`Cashbox`**, lo suma al saldo físico de la caja mostrado en **Standings**:
* Registra el ingreso de la venta y desvía cualquier apartado fiscal configurado hacia **`VAT RES.` (VAT Bank)**.
* Descuenta las tallas de merch vendidas del inventario de **Merch Warehouse** (o registra los recuentos de Entradas en Puerta).
* Calcula automáticamente los repartos de beneficio entre los miembros activos con derecho a merch (`Merch cut`).
* Carga la custodia (`Cashbox` o el miembro que tiene los billetes), lo cual se liquida fácilmente después mediante **`RECONCILE`** (`COUNT & RECONCILE PHYSICAL TILL`) o **Settle Up**.

:::tip Efectivo de Puerta Multi-Custodio y Cajas de Taquilla
Cuando un **Promoter**, **Venue**, **Tour Manager**, **Terminal de Hardware Emparejado** o **Banda** vende Entradas en Puerta en efectivo, BandMath agrupa esos totales de efectivo por custodio dentro de **[Informes de Turno y Entregas de Caja (Shift Reports & Cash Drops)](../Events_and_Closing_Room/03_Door_Tickets_and_Bouncer_Mode.md)** y netea automáticamente el efectivo ya cobrado frente a los pagos finales en **[The Closing Room](../Events_and_Closing_Room/04_Multi_Band_Closing_Room.md)**. Para giras con efectivo extranjero, consulta **[Giras Multidivisa](/docs/Touring_Playbooks/cross-border-touring-one-home-currency)**.
:::
