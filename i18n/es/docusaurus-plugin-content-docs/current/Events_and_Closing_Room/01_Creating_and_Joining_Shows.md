---
sidebar_position: 1
sidebar_label: Crear y Unirse a Conciertos
---
# Crear y Unirse a Conciertos Multibanda

Los conciertos en directo rara vez los organiza una sola persona. En cualquier noche, un show reúne a una **Sala (`Venue`)**, un **Promotor (`Promoter`)**, un **Tour Manager**, un **Cabeza de Cartel (`Headliner`)** y una o más bandas invitadas (**`Support` / `Opener`**). BandMath conecta a todas las partes del cartel en un único evento compartido—visible dentro de tu **Hoja de Ruta del Show (`Show Call Sheet`)**—usando un **Código de Acceso al Show de 6 Caracteres (Show Access Code)**.

![Calendario de Conciertos de la Sala](./assets/venue-settlement-hub.png)

---

## 1. Cualquiera Puede Crear el Concierto (100% Gratis)

Nunca tienes que esperar a que una persona concreta configure el concierto en BandMath:
* **Bandas:** Crea un **Live Show** dentro de la pestaña **Events** (`+ ADD` en cualquier fecha del calendario).
* **Promotores, Salas y Tour Managers:** Crea el evento dentro de la pestaña **Calendar / Shows** de tu centro de liquidación de 3 pestañas y añade franjas del cartel, tipos de entrada y horarios de citación.

Crear un evento, configurar tarifas de entradas, asignar personal de puerta, invitar bandas al cartel y ejecutar las cuentas en **The Closing Room** es **100% gratuito** para todos los tipos de cuenta.

![Show Call Sheet en Event Details](./assets/event-call-sheet.png)

---

## 2. El Código de Acceso al Show de 6 Caracteres (`JOIN SHOW`)

Cada evento en BandMath genera un **Show Access Code** único y un Event ID mostrados en el **Show Call Sheet (`BILL & INFO`)**.

### Unirse como Banda (`Headliner`, `Co-Headliner`, `Support`, `Opener`)
Cuando tu banda llega al club (o mientras organiza la fecha con semanas de antelación):
1. Abre la pestaña **Events** e introduce el código del concierto compartido por el Promoter, Venue, Tour Manager o la Banda organizadora.
2. Confirma tu posición en el cartel (`Headliner`, `Support` u `Opener`) y tu hora de actuación en el **Show Call Sheet**.

### Unirse a Mitad de Concierto (Sincronización Retroactiva de Merch y Repartos)
¿Se os olvidó introduciros con el código del concierto antes de abrir puertas? **Sin problema.** Una banda puede unirse en cualquier momento—incluso en mitad del concierto o justo antes de pasar por oficina a liquidar:
* **Captura Retroactiva de Merch:** BandMath vincula automáticamente cada venta de merch en el POS que tu banda haya cobrado durante la **Ventana de Merch del Evento (`Event Merch Window`)** directamente con tu Deal Sheet.
* **Reequilibrio Dinámico del Bote Común:** Cualquier gasto o ingreso compartido a partes iguales (`1/N`) que siga sin liquidar se recalcula automáticamente de `1/N` a `1/(N+1)` entre el cartel actualizado sin alterar las filas ya liquidadas.

### Desbloquear como `Promoter`, `Venue` o `Tour Manager`
Si una banda creó primero el evento, el Promoter, Venue o Tour Manager puede introducir exactamente el mismo código del show en su panel para vincular su organización, gestionar cajas de taquilla, rastrear atribución y liquidar la noche.

:::note Conciertos Internacionales y Regla de Misma Moneda al Vincular
Para mantener 100% exacto el libro mayor de cada parte, **todos los espacios vinculados mediante un Show Code deben compartir la misma Moneda Local (`Home Currency`)** (p. ej., todos en `€ EUR` o todos en `£ GBP`). Si tu banda está de gira en el extranjero y toca en una sala cuya sala de liquidación (`Closing Room`) opera en otra moneda (por ejemplo, una banda de `€ EUR` tocando en una sala de `PLN` en Varsovia), **no os vinculéis mediante el Show Code**—en su lugar, pide al Organizador que mantenga a tu banda como una **franja offline/sin vincular** con vuestra dirección de correo para recibir igualmente por email el **Estado de Cierre del Evento (`Event Closing Statement`)** oficial y desglosado. Consulta **[Giras Multidivisa](../Advanced_Workflows/02_Multi_Currency_Touring.md#b-foreign-venue-closing-rooms-vs-diy-headline-shows-abroad)**.
:::

---

## 3. Horarios de Escenario vs. Ventanas de Merch Personalizables

BandMath mantiene separado **cuándo toca una banda sobre el escenario** de **cuándo se atribuyen sus ventas de merch al concierto**:

| Franja Horaria | Cómo Funciona |
| :--- | :--- |
| **Turno de Escenario (`Run-of-Show Stage Slot`)** (`8:15 PM · 45 min`) | Hora opcional de actuación mostrada en el **`BILL & INFO` Show Call Sheet** y emparejada limpiamente con tu [Organizador de Setlists (Setlist Organizer)](../Features/05_Setlist_Organizer.md). |
| **Ventana Horaria de Ventas de Merch (`MERCH WINDOW`)** | Controla qué ventas de **Merch Store** y Tap to Pay se asignan automáticamente a este concierto en **`DEAL SHEET`**. Elige Preajustes Rápidos (**`Show Day (12 AM – 4 AM)`**, **`Evening (3 PM – 4 AM)`**, **`Full Day (24h)`** o **`Weekend Festival (48h)`**) o define cualquier fecha y hora de inicio/fin personalizada. |

![Hoja de Ventana Horaria de Merch](./assets/event-merch-window.png)

:::tip Siguiente Paso: Reclamar Venta Online de Entradas
Una vez creado tu evento, lee [Venta Online, Bloqueo en Primera Venta y Enlaces de Promoción](./02_Online_Ticketing_and_Promoter_Links.md) para ver cómo cualquier comercio conectado del cartel puede activar venta anticipada y compartir flyers QR con seguimiento.
:::
