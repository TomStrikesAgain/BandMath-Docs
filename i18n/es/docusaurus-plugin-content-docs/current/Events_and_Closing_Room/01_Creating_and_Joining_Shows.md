---
sidebar_position: 3
sidebar_label: Crear y Unirse a Conciertos
---
# Crear y Unirse a Conciertos Multibanda

Los conciertos en directo rara vez los organiza una sola persona. En cualquier noche, un show reúne a una **Sala (`Venue`)**, un **Promotor (`Promoter`)**, un **Tour Manager**, un **Cabeza de Cartel (`Headliner`)** y una o más bandas invitadas (**`Support` / `Opener`**). BandMath conecta a cada banda del cartel en un único evento compartido—visible dentro de tu **Hoja de Ruta del Show (`Show Call Sheet` / `BILL & INFO`)**—usando **Códigos de Invitación de Banda de 6 Caracteres (`6-Character Band Invite Codes`)** por cada franja.

![Calendario de Conciertos de la Sala](./assets/venue-settlement-hub.png)

---

## 1. Cualquiera Puede Crear el Concierto (100% Gratis)

Nunca tienes que esperar a que una persona concreta configure el concierto en BandMath:
* **Bandas:** Crea un **Live Show** dentro de la pestaña **Events** (`+ ADD` en cualquier fecha del calendario).
* **Promotores, Salas y Tour Managers:** Crea el evento dentro de la pestaña **Calendar / Shows** de tu centro de liquidación de 3 pestañas y añade franjas del cartel, tipos de entrada y horarios de citación.

Crear un evento, configurar tarifas de entradas, asignar personal de puerta, invitar bandas al cartel y ejecutar las cuentas en **The Closing Room** es **100% gratuito** para todos los tipos de cuenta.

![Show Call Sheet en Event Details](./assets/event-call-sheet.png)

---

## 2. Códigos de Invitación de Banda de 6 Caracteres por Franja (`JOIN SHOW`)

Cuando un organizador crea un concierto y añade franjas al cartel en la **Hoja de Ruta del Show (`Show Call Sheet` / `BILL & INFO`)**, BandMath genera un **Código de Invitación de Banda de 6 Caracteres (`6-Character Band Invite Code`)** específico para cada franja de banda (por ejemplo, `SY32QT` para el Cabeza de Cartel y `2MXRE8` para el artista invitado).

### Unirse como Banda (`Headliner`, `Co-Headliner`, `Support`, `Opener`)
Cuando tu banda llega al club (o mientras organiza la fecha con semanas de antelación):
1. Abre la pestaña **Events** y pulsa **`JOIN SHOW`**, luego introduce el **Código de Invitación de Banda de 6 caracteres (`6-character Band Invite Code`)** asignado a la franja de tu banda por el Promoter, Venue o Tour Manager.
2. Confirma tu posición en el cartel (`Headliner`, `Support` u `Opener`) y tu hora de actuación en el **Show Call Sheet (`BILL & INFO`)**.

### Unirse a Mitad de Concierto (Sincronización Retroactiva de Merch y Repartos)
¿Se os olvidó introducir vuestro Código de Invitación de Banda antes de abrir puertas? **Sin problema.** Una banda puede introducir su código en cualquier momento—incluso en mitad del concierto o justo antes de pasar por oficina a liquidar:
* **Captura Retroactiva de Merch:** BandMath vincula automáticamente cada venta de merch en el POS que tu banda haya cobrado durante la **Ventana de Merch del Evento (`Event Merch Window`)** directamente con tu Deal Sheet.
* **Reequilibrio Dinámico del Bote Común:** Cualquier gasto o ingreso compartido a partes iguales (`1/N`) que siga sin liquidar se recalcula automáticamente de `1/N` a `1/(N+1)` entre el cartel actualizado sin alterar las filas ya liquidadas.

### Conectar una Sala (`VENUE INVITE CODE`) y Espacios de Organizador
El **Promoter**, **Venue** o **Tour Manager** que crea el evento lo gestiona directamente desde su espacio de trabajo. Cuando todavía no hay ningún espacio de Sala (`Venue`) conectado, pulsa la fila **`VENUE`** dentro de **`BILL & INFO` → `SHOW CALL SHEET`** para mostrar el **`VENUE INVITE CODE`** del evento, de modo que el club pueda vincular su espacio `Venue` de BandMath directamente al cartel, gestionar cajas de taquilla, rastrear atribución y liquidar el concierto.

:::note Conciertos Internacionales y Regla de Misma Moneda al Vincular
Para mantener 100% exacto el libro mayor de cada parte, **todos los espacios vinculados mediante un Show Code deben compartir la misma Moneda Local (`Home Currency`)** (p. ej., todos en `€ EUR` o todos en `£ GBP`). Si tu banda está de gira en el extranjero y toca en una sala cuya sala de liquidación (`Closing Room`) opera en otra moneda (por ejemplo, una banda de `€ EUR` tocando en una sala de `PLN` en Varsovia), **no os vinculéis mediante el Show Code**—en su lugar, pide al Organizador que mantenga a tu banda como una **franja offline/sin vincular** con vuestra dirección de correo para recibir igualmente por email el **Estado de Cierre del Evento (`Event Closing Statement`)** oficial y desglosado. Consulta **[Giras Multidivisa](/docs/Touring_Playbooks/cross-border-touring-one-home-currency#b-foreign-venue-closing-rooms-vs-diy-headline-shows-abroad)**.
:::

---

## 3. Horarios de Escenario vs. Ventanas de Merch Personalizables

BandMath mantiene separado **cuándo toca una banda sobre el escenario** de **cuándo se atribuyen sus ventas de merch al concierto**:

| Franja Horaria | Cómo Funciona |
| :--- | :--- |
| **Turno de Escenario (`Run-of-Show Stage Slot`)** (`8:15 PM · 45 min`) | Hora opcional de actuación mostrada en el **`BILL & INFO` Show Call Sheet** y emparejada limpiamente con tu [Organizador de Setlists (Setlist Organizer)](/es/docs/Events_and_Closing_Room/Setlist_Organizer) y con la tarjeta **`TONIGHT'S SETLIST`** (donde las bandas pueden elegir el setlist de esta noche y pulsar **`Download Setlist`**, **`Copy Setlist Link`** en Web o **`Send Setlist`** en móvil para obtener un PDF imprimible de 1 página). |
| **Ventana Horaria de Ventas de Merch (`MERCH WINDOW`)** | Controla qué ventas de **Merch Store** y Tap to Pay se asignan automáticamente a este concierto en **`DEAL SHEET`**. Elige Preajustes Rápidos (**`Show Day (12 AM – 4 AM)`**, **`Evening (3 PM – 4 AM)`**, **`Full Day (24h)`** o **`Weekend Festival (48h)`**) o define cualquier fecha y hora de inicio/fin personalizada. |

![Hoja de Ventana Horaria de Merch](./assets/event-merch-window.png)

:::tip Siguiente Paso: Reclamar Venta Online de Entradas
Una vez creado tu evento, lee [Venta Online, Bloqueo en Primera Venta y Enlaces de Promoción](/es/docs/Events_and_Closing_Room/Online_Ticketing_and_Promoter_Links) para ver cómo cualquier comercio conectado del cartel puede activar venta anticipada y compartir flyers QR con seguimiento.
:::
