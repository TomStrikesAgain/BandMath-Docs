---
sidebar_position: 5
sidebar_label: Terminales de Puerta, Entregas de Caja y Modo Bouncer
---
# POS de Entradas en Puerta, Cajas de Taquilla y Modo Bouncer

Cuando se abren las puertas en un club o festival, el público de taquilla compra **Entradas en Puerta (Door Tickets)** mientras se escanean las **Entradas QR** de preventa. BandMath ofrece a promotores, salas, tour managers y bandas un flujo completo de taquilla multiteléfono y escáner de acceso—sin exponer los libros contables internos.

---

## 1. POS de Entradas en Puerta Multi-Custodio (`ADD TICKET`)

En un concierto en vivo, el organizador que gestionó la preventa online no siempre es quien cobra efectivo o tarjetas en la entrada. Cualquier participante autorizado del show puede cobrar entradas en puerta hacia su propia Cuenta de Comercio conectada o su `Cashbox`:

1. Pulsa para vender un tipo de entrada del evento (abriendo **`ADD TICKET`**), elige la cantidad y decide si dar acceso al fan en el acto (**`Check in immediately (Walk-up door entry)`**) o dejar la casilla sin marcar para una **venta presencial anticipada** *(que envía por email una entrada QR activa sin escanear para la noche del show)*.

![Hoja Añadir Entrada en Puerta](./assets/door-add-ticket.png)

2. Abre **`SHOPPING CART`** y cobra al fan mediante **`Card`** (**Tap to Pay**), **`Cash`** o **`Pay by QR Code`**.
3. Si el fan va a recibir una entrada QR por correo, recoge su email en **`Sold! Send QR Tickets`** (con opción de **`Join Mailing List`** bajo consentimiento RGPD)—o en accesos directos en puerta (`Check in immediately`), recoge el correo o pulsa **`Skip Receipt`** en **`Sold! Email Receipt?`** para que la cola no se detenga en horas punta.

![Sold! Send QR Tickets](./assets/email-qr-tickets.png)

![Sold! Email Receipt con Opción Skip](./assets/email-receipt-skip.png)

4. **Compensación Automática en Mesa de Cierre:** En [The Closing Room](/es/docs/Events_and_Closing_Room/Multi_Band_Closing_Room), BandMath separa `Web Sales Net` de `Door Sales Net` por custodio y descuenta automáticamente el efectivo ya cobrado en puerta frente a los pagos finales.

---

## 2. Personal y Cajas de Taquilla (`6-Character Till Codes` y Emparejamiento QR)

Las salas concurridas y festivales operan varios teléfonos en puerta a la vez. Dentro de tu espacio `Promoter`, `Venue` o `Tour Manager`, abre la 3.ª pestaña inferior—**`Staff & Box Office Tills`**—para gestionar a cada operador de entrada:

![Centro Staff & Box Office Tills](./assets/promoter-staff-tills.png)

* **Emparejar y Renombrar Dispositivos Dedicados de Puerta / Bouncer (`PAIR AS DOOR / BOUNCER TERMINAL`):** Los nuevos terminales reciben automáticamente nombres únicos autoincrementados (p. ej., `Door 1`, `Door 2`), y puedes pulsar el icono del lápiz **`Rename Terminal`** en cualquier fila de **`Staff & Box Office Tills`** para etiquetarlo con claridad (p. ej., `Main Gate Scanner` o `VIP Door`). Pulsa **`QR / RE-PAIR`** en una fila **`HARDWARE TERMINAL`** para mostrar su código QR de emparejamiento único y su **Código de Emparejamiento de Terminal de 6 Caracteres (`6-Character Terminal Pairing Code`)**. En la pantalla de inicio de sesión del teléfono de puerta, pulsa **`PAIR AS DOOR / BOUNCER TERMINAL`** y **escanea el código QR** o **escribe directamente el Código de Emparejamiento de Terminal de 6 Caracteres**—vinculando el dispositivo al instante con tu cuenta comercial sin introducir contraseñas de administrador.
* **Vincular una Cuenta Personal de Staff (`JOIN ORGANIZATION WITH TILL CODE`):** El personal de puerta contratado que ya tenga su propio inicio de sesión de BandMath también puede abrir **`Settings` → `USER SETTINGS`** e introducir un **código de caja de 6 caracteres (`6-character Till Code`)** en **`JOIN ORGANIZATION WITH TILL CODE`** para operar con permisos limitados de **`DOOR & BOX OFFICE STAFF`**.

![Hoja de Emparejamiento QR de Terminal](./assets/terminal-qr-pairing-sheet.png)

---

## 3. Fondos de Cambio Activos e Informes de Turno (`SHIFT REPORTS`)

Cada turno de taquilla registra su propio fondo inicial en efectivo, ventas con tarjeta y ventas en efectivo por separado para que las noches con varios empleados cuadren sin confusiones:

* **Pulsa `CHECK OUT TERMINAL & START SHIFT` en el Dispositivo de Puerta:** Antes de escanear o vender entradas en taquilla, el operador de puerta introduce su nombre y un fondo inicial de cambio opcional dentro de **`STANDBY / READY FOR SHIFT`** para abrir su turno auditable.
* **Consultar Totales en Vivo del Turno, Ritmo de Acceso y Cerrar Turno (`SHIFT REPORTS` vs. Terminal de Puerta):** Los **Terminales de Puerta** emparejados permanecen acotados a la venta de entradas y al escaneo QR (no muestran el botón administrativo `SHIFT REPORTS` del organizador). Los organizadores auditan en cualquier momento el efectivo bruto en vivo, las ventas con tarjeta y los turnos activos y cerrados desde **`Event Details` → `TICKETS` → `SHIFT REPORTS`** o desde **`Staff & Box Office Tills` → `CHECK IN / CASH DROP`**. El informe incluye un resumen de **`LIVE DOOR THROUGHPUT (15M)`** que muestra los escaneos de cada terminal en los últimos 15 minutos (`scans/min` + total de escaneos) y los pedidos/ventas en puerta de los últimos 15 minutos, ordena los terminales en **`ACTIVE SHIFT`** por encima de los turnos **`CLOSED`**, y registra `Tickets Scanned`, `Card / Tap to Pay Sales`, `Starting Cash Float`, `Cash Tickets / Orders Sold`, `Expected Total in Pouch`, `Expected Net Cash Drop` y **`Actual Cash Dropped`** con indicadores automáticos de **`EXACT MATCH`** o descuadre.

![Pantalla de Apertura de Turno del Terminal](./assets/terminal-shift-checkout.png)

![Hoja Terminal Shift Reports](./assets/end-shift-cash-drop-modal.png)

---

## 4. Modo Bouncer, Lista de Invitados (`Guest List`) y Bloqueo de Seguridad

### Escaneo QR en Vivo y Alerta de Fecha Incorrecta
Abre **Bouncer Mode** y activa el **Bouncer Safety Lock** antes de entregar tu dispositivo a un portero o voluntario:

![Escáner Bouncer en Vivo](./assets/bouncer-scanner-live.png)

* **Validación QR Instantánea y Aviso de Show Equivocado:** Valida entradas al momento con vibración háptica y lanza una alerta inconfundible de **`Wrong Show Date`** si un fan escanea una entrada de otra noche en una residencia de varios días.
* **Salida Protegida por Biometría / Código:** Intentar salir de `Bouncer Mode` hacia `Standings`, `Ledger` o `Settings` exige autenticación del dispositivo (Face ID, Touch ID o Código).

![Alerta Wrong Show Date en Bouncer](./assets/bouncer-wrong-show-date.png)

### Check-In en Vivo y Anulación de Entradas en Efectivo en `Guest List`
Desde **`Event Details` → `TICKETS`** (bajando hasta abajo) o dentro del modo de puerta, abre **`Guest List`** para ver el progreso de accesos en vivo (`116 / 191 checked in`), revisar emails de compradores y número de entradas (`1 Ticket`, `Scanned`, `All Scanned`), dar entrada manual a asistentes que se hayan quedado sin batería o **anular/reembolsar pedidos erróneos de entradas pagadas en efectivo en puerta** de forma limpia para que el conteo de puerta y el cuadre de entrega de caja sigan siendo exactos.

![Hoja Event Guest List](./assets/guest-list-sheet.png)

### Bloquear También el Gesto de Inicio: Fijación de Apps en Android y Acceso Guiado en iOS

El **Bouncer Safety Lock** de BandMath impide que el personal de puerta cambie de pestaña dentro de la app. Combínalo con el modo quiosco de tu sistema operativo para bloquear también el **gesto de Inicio / Selector de Apps**:

#### En Android (Fijación de Aplicaciones / App Pinning)
1. **Configuración única:** Abre **Ajustes** de Android → **Seguridad y privacidad** (o **Seguridad**) → **Más ajustes de seguridad y privacidad** (o **Avanzados**) → **Fijar aplicaciones / App pinning** *(en Samsung One UI se llama **Anclar ventanas / Pin windows**)* y actívalo junto con **Pedir PIN antes de desfijar**.
2. **Fijar BandMath:** Activa **Bouncer Safety Lock** en BandMath y abre la vista de **Recientes / Selector de Apps**:
   * **Navegación por gestos:** Desliza hacia arriba despacio desde el borde inferior y **mantén pulsado** hasta que aparezcan las tarjetas de apps.
   * **Navegación de 3 botones:** Pulsa el botón **cuadrado (`■`) de Recientes**.
3. Pulsa el **icono de BandMath** sobre la tarjeta de vista previa y elige **Fijar** (o **Anclar esta aplicación**).
4. **Para desfijar:** Desliza hacia arriba y **mantén pulsado** *(o mantén **Atrás (`◀`) + Recientes (`■`)** en modo 3 botones)* e introduce tu PIN o biometría.

#### En iPhone e iPad (Acceso Guiado / Guided Access)
1. **Configuración única:** Abre **Ajustes** de iOS → **Accesibilidad** → **Acceso guiado (Guided Access)** → **Activar**, y configura **Ajustes de código** / **Face ID / Touch ID**.
2. **Bloquear en BandMath:** Activa **Bouncer Safety Lock**, haz **triple clic en el botón lateral** *(o botón de inicio)* y pulsa **Empezar**.
3. **Para salir:** Haz **triple clic en el botón lateral** *(o doble clic con Face ID / Touch ID)*, autentícate y pulsa **Finalizar**.

:::note Requisito de Cámara Móvil para Escaneo QR en Vivo
El escaneo QR en vivo mediante cámara en **Bouncer Mode** está disponible en las apps móviles de **iOS y Android**. En navegadores web, utiliza la hoja en vivo **Guest List** para realizar el check-in manual.
:::
