---
sidebar_position: 4
sidebar_label: Venta Online y Enlaces de Promoción
---
# Venta Online, Bloqueo en Primera Venta y Enlaces de Atribución

En giras DIY e independientes, quien crea el evento en el calendario no siempre es el comercio que procesa la venta anticipada de entradas online. A veces el **Promotor (`Promoter`)** lleva la preventa, a veces la **Sala (`Venue`)** gestiona la taquilla y a veces el **Cabeza de Cartel (`Headliner`)** se encarga de las entradas en un cartel local.

BandMath resuelve todos los casos con claridad mediante nuestra **Reclamación de Venta Online en 3 Estados**, el panel en vivo **`Tickets Dashboard`** y **Flyers QR con Atribución**.

![WebCheckout de Entradas para Fans](./assets/fan-ticketing-checkout.png)

---

## 1. Reclamación de Venta Online en 3 Estados y Bloqueo en Primera Venta (`🔒`)

Cada evento con tarifas de entrada pasa por tres estados en la pestaña **`TICKETS`**:

### Estado 1: Sin Reclamar (Configuración Gratuita)
Cualquier espacio gratuito de **Band**, **Promoter**, **Venue** o **Tour Manager** puede crear un evento y definir tipos de entrada, precios, aforos y el [Tipo Impositivo de Entradas del Evento (Event Ticket Tax Rate)](/docs/Touring_Playbooks/vat-on-concert-tickets-and-merch-europe) antes de asignar un comercio vendedor.

### Estado 2: Reclamada y Cambiable (`0` Entradas Vendidas)
Cualquier participante conectado con suscripción Merchant activa y cuenta Stripe vinculada—**Promoter**, **Venue**, **Tour Manager** o **Band**—puede reclamar la venta online mientras haya **`0` entradas vendidas**. Mientras no se haya vendido ninguna entrada, la titularidad puede reasignarse.

### Estado 3: Bloqueada Permanentemente en la Entrada n.º 1 (`🔒`)
En el instante en que se vende la **primera entrada online**, BandMath bloquea la venta online (insignia **`ONLINE TICKETING LOCKED`** arriba en la pestaña **`TICKETS`**):
* El comercio titular de la venta online **ya no puede cambiarse** a mitad de campaña, asegurando que todas las comisiones de Stripe, apartados de IVA y recaudación anticipada cuadren bajo un único Comercio Registrado (*Merchant of Record*).

![Panel de Entradas del Evento](./assets/event-tickets-tab.png)

### Tarifas de Entradas, Desglose Web vs. Puerta e Informes de Turno
Dentro de **`Event Details` → `TICKETS`**, puedes seguir recuentos en directo de **`WEB SALES`**, **`DOOR SALES`** y **`CHECK-IN`** (`Scanned / Total`), revisar **`TICKET TIERS & NET REVENUE`** (`DETAILS` → **`TICKET BREAKDOWN`** mostrando Puerta Efectivo/Tarjeta vs. Web Neto de Impuestos y Stripe) o pulsar **`SHIFT REPORTS`** para auditar las entregas de caja en taquilla.

![Hoja Ticket Breakdown del Evento](./assets/event-ticket-breakdown.png)

---

## 2. Enlaces de Atribución por Banda y Promotor (`Share Ticket Link`)

Cuando cuatro bandas y un promotor comparten cartel, todos quieren cifras claras de preventa: **"¿Cuántas entradas anticipadas vendió realmente cada artista?"**

![Hoja Share Ticket Link](./assets/share-ticket-link.png)

1. Pulsa **`Share`** en el evento para abrir la hoja **`Share Ticket Link`**.
2. Elige tu **`ATTRIBUTION LINK TARGET`** (`My Link`, o genera un enlace en nombre del **Promoter**, **Tour Manager** o **Venue** conectado).
3. Pulsa **`Copy Link`**, **`Share Black QR Code`** *(tinta oscura para carteles claros)* o **`Share White QR Code`** *(tinta blanca sobre fondo transparente para flyers oscuros)*.
4. Cada venta completada a través de ese enlace acredita directamente a la parte correspondiente en **`WEB TICKET LINK ATTRIBUTION`** dentro de la pestaña **`TICKETS`**—sin necesidad de duplicar tipos de entrada.
5. Estas ventas por enlace alimentan directamente los preajustes **`100% Own Links`** y **`Pro-Rata by Sales`** dentro de **`DEAL SHEET` → `TICKET SPLIT`** en **[The Closing Room y Liquidación](/es/docs/Events_and_Closing_Room/Multi_Band_Closing_Room)**.

![Hoja Ticket Split](./assets/ticket-split-sheet.png)

---

## 3. Clasificación `TOP SHARES` y Referidos de Fans

Junto con la atribución de bandas y promotores, los compradores y promotores locales (*street-team*) que comparten su propio enlace de referido de WebCheckout suben en la tabla en vivo **`TOP SHARES`** dentro de la pestaña **`TICKETS`**—permitiendo a los organizadores premiar a los mejores fans con mejoras en lista de invitados o merch gratis en el puesto.
