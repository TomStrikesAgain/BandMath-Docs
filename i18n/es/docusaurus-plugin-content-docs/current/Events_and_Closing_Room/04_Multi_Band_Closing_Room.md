---
sidebar_position: 6
sidebar_label: The Closing Room y Liquidación
---
# La Sala de Liquidación Multibanda (`The Closing Room`) y Cierre Nocturno

Al terminar la noche, liquidar un cartel no debería requerir una hoja de cálculo rota ni recibos garabateados en papel. **The Closing Room** de BandMath (`Event Details` → **`DEAL SHEET`**) conecta al **Promoter**, la **Venue**, el **Tour Manager** y a cada **Banda (`Band`)** del cartel en un único libro de liquidación compartido y matemáticamente verificado.

![Deal Sheet Maestro del Promotor](./assets/closing-room-deal-sheet.png)

---

## 1. `Deal Sheet` Maestro del Promotor/Sala vs. Vista Privada de Banda

No todas las partes necesitan ver el caché privado de otra banda:
* **Deal Sheet de Organizador / Maestro (Promoter, Venue, Tour Manager):** Incluye un selector **`SWITCH`** (`Deal sheet 5 of 6`) para saltar entre el resumen de Promotor/Sala y la hoja individual de cualquier banda, gestionar garantías **`$ FLAT FEE`**, revisar comisiones de merch desglosadas, marcar la lista **`Settlement Checklist (Nightly Closeout)`**, editar **`Merch Window`**, registrar movimientos **`CASHBOX & NIGHTLY CLOSEOUT`** (`+ INCOME`) y enviar liquidaciones finales.
* **Vista Privada de Banda (`Band Privacy View`):** Muestra **`PRIVATE DEAL VIEW • MANAGED BY ...`** con tus repartos transparentes (`Web Ticket Sales`, `Door Sales`, `Venue Merch Cut`), **`TOTAL DEAL PAYOUT`**, estado de liquidación (**`SETTLED`**) y **`Merch Window`** activa—manteniendo confidenciales los honorarios privados de otros artistas.

![Vista Privada de Deal Sheet de Banda](./assets/band-deal-sheet.png)

---

## 2. Garantías, Bote Común, Donaciones (`Donations`) y Comisiones de Merch de la Sala

Dentro de **`DEAL SHEET`**, los organizadores combinan porcentajes de taquilla, cachés fijos, gastos compartidos, **Donaciones (`Donations`)** del público y comisiones de merch con total claridad:

* **Garantías Fijas y Alquiler de Sala (`$ FLAT FEE`):** Elige preajustes rápidos (`€100`, `€200`, `€300`, `€500` o `Custom`) e indica si lo abona la **Venue** o el **Promoter**.

![Hoja de Garantía Fija](./assets/flat-deal-term.png)

* **Costes de Producción Compartidos (Flujo en 2 pasos):**
  1. Abre **`BILL & INFO`** → pulsa **`+ ADD`** → **`Sound / Crew`** para añadir al técnico de sonido, seguridad o personal de producción al concierto.
  2. Abre **`DEAL SHEET`** → pulsa **`SWITCH`** para seleccionar la hoja de ese técnico → pulsa **`FLAT PAY`** → elige **`Shared Across Bands`** para dividir el coste de producción a partes iguales entre el cartel (con redondeo automático al céntimo mediante **[The Penny Catcher](/es/docs/Ledger_and_Treasury/The_Penny_Catcher)** y reequilibrio en vivo si una banda se une a mitad de noche).
* **Bote Común, `EXTRA PAY` y `Donations` (`1/N`, `%`, Fijo):** Divide gastos comunes de producción o ingresos compartidos—incluidas las **`Donations`** (propinas del concierto y taquilla inversa registradas mediante **`+ INCOME`**)—entre el cartel con redondeo automático al céntimo mediante **[The Penny Catcher](/es/docs/Ledger_and_Treasury/The_Penny_Catcher)** y reequilibrio en vivo si una banda se une a mitad de noche. En **`DEAL SHEET`**, **`EXTRA PAY`** (junto al acceso rápido de bonus de barra en la tarjeta del artista) abre **`ADD SHOW POT INCOME`** con calculadora de porcentaje, deslizador y autoajuste.
* **Hoja de Reparto de Entradas (`TICKET SPLIT` — `WEB SALES` y `DOOR SALES`):** Visible siempre en **`DEAL SHEET`** justo después de **`MERCH CUTS`**, **`TICKET SPLIT`** permite repartir la venta online y la taquilla de puerta de una sola vez:
  * **Pestañas `WEB SALES` y `DOOR SALES`:** Alterna entre preventa online y taquilla con recuento en vivo y totales Neto/Bruto.
  * **Base del Bote (`Net of VAT` / `Gross` + `Deduct Stripe`):** Elige si el reparto se calcula antes o después de impuestos de entrada y si se descuentan las comisiones de Stripe antes de repartir.
  * **`SHOW FORMULA PRESETS`:** **`100% Own Links`** *(Web Sales: cada participante se queda el 100 % de sus propios **[enlaces de atribución](/es/docs/Events_and_Closing_Room/Online_Ticketing_and_Promoter_Links)**)*, **`Split Evenly`** *(reparto equitativo)*, **`Pro-Rata by Sales`** *(proporcional a las ventas por enlace, o reparto equitativo si aún hay 0 ventas por enlace)* y **`Custom`** *(porcentajes manuales; si supera el 100 %, el botón cambia a **`BALANCE`**)*.
  * **`House Remainder` y `✓ APPLY DEALS`:** Activa o desactiva participantes, revisa **`Assigned`** frente a **`House Remainder`** y pulsa **`✓ APPLY DEALS`** para aplicar los acuerdos a todas las hojas.

![Hoja Ticket Split](./assets/ticket-split-sheet.png)
* **Comisiones de Merch de la Sala (`VENUE MERCH CUTS (HALL FEES)`) y Desgloses (`MERCH CUTS`):** Tanto **Promoters**, como **Venues** y **Tour Managers** disponen de la configuración completa de **`MERCH CUTS`** directamente dentro de **`DEAL SHEET`** *(nota: el control `MERCH CUTS` se desbloquea automáticamente en cuanto al menos una banda con categorías de merch se une al cartel)*. Configura porcentajes de sala predefinidos o personalizados (**`10%`**, **`15%`**, **`20%`**, **`25%`**, **`Custom`**), activa o desactiva **`Net of Tax`** (neto de impuestos) y **`Less Stripe`** (menos comisiones de Stripe), y elige exactamente qué categorías de merch participan para cada banda dentro de **`VENUE MERCH CUTS (HALL FEES)`**. BandMath agrupa automáticamente los pedidos POS dentro de la **Merch Window** configurada y verifica los totales exactos de artículos, coste (COGS) y beneficio dentro de **`MERCH BREAKDOWN`**.

![Hoja Venue Merch Cuts](./assets/venue-merch-cuts-sheet.png)

![Hoja Event Merch Breakdown](./assets/event-merch-breakdown.png)

---

## 3. Compensación Multi-Custodio y Registro en Libro Mayor

Como las entradas pueden venderse online por un organizador y en puerta por varios custodios, las hojas `Deal Sheet` calculan automáticamente los sobres netos de liquidación—abonando cuotas de entradas y garantías mientras deducen costes compartidos de producción, comisiones de merch de la sala y el efectivo o tarjeta ya cobrados en puerta por esa parte.

Cuando una partida de liquidación se marca como liquidada:
* **Seguimiento de Custodia (`Cash` vs. `Bank Transfer` / Pago Mixto):** Asigna si los fondos entraron en **`Band Bank`**, **`Cashbox`** o en el bolsillo de un miembro activo concreto.
* **Sincronización Instantánea con el Libro de la Banda:** El **Transaction Feed** y **Standings** de tu banda se actualizan automáticamente (`Show Payout` + `Cashbox` / custodia de miembro), eliminando la doble introducción de datos.

---

## 4. Envío en Un Toque de Liquidaciones Finales por Email

Una vez completado el **`Settlement Checklist`**, el responsable de cierre pulsa **`Email Final Closing Receipts`** al final de **`DEAL SHEET`**:
* BandMath envía por correo liquidaciones HTML listas para contabilidad, con privacidad filtrada por rol, a la Sala (`Venue`), Promotor (`Promoter`), Tour Manager y cada Banda del cartel (incluidas las franjas offline/sin vincular con email de contacto).
* Si cambian las condiciones del acuerdo, el bote compartido o el estado de liquidación tras enviar los recibos, BandMath muestra una **insignia de recibo desactualizado** para recordar el reenvío.

:::tip Bandas Internacionales de Gira (Distinta Moneda Local)
Como una sala de liquidación multibanda (`Closing Room`) opera en una sola moneda común, las bandas extranjeras visitantes con distinta Moneda Local permanecen como **franjas offline/sin vincular** en el Deal Sheet del Organizador con su correo electrónico. Aun así reciben el correo completo con el **Event Closing Statement** desglosado en la moneda local del show y registran su pago convertido en su propio libro mayor en su Moneda Local. Consulta **[Giras Multidivisa](/docs/Touring_Playbooks/cross-border-touring-one-home-currency#b-foreign-venue-closing-rooms-vs-diy-headline-shows-abroad)**.
:::
