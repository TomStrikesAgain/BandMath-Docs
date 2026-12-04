---
sidebar_position: 4
sidebar_label: Promotores, Salas y Tour Managers
---
# Guía Rápida para Promotores, Salas y Tour Managers

BandMath no es solo para las bandas sobre el escenario: está diseñado para **Promotores Independientes (`Promoter`)**, **Gestores de Salas (`Venue`)** y **Tour Managers (`Tour Manager`)** que contratan carteles, gestionan reservas de fechas (*holds*), asignan cajas de taquilla al personal, escanean entradas QR en puerta y liquidan la noche en oficina.

Cuando creas o cambias a un espacio de trabajo **`Promoter`**, **`Venue`** o **`Tour Manager`** (mediante el Menú Lateral **`≡` → `Switch Workspace`**), BandMath cambia a un **Centro de Taquilla y Liquidaciones de 3 Pestañas**.

---

## 1. La Barra de 3 Pestañas de Taquilla y Liquidación

Las organizaciones externas no necesitan matrices de tallas de camisetas ocupando pantalla mientras las puertas están abiertas. Tu barra inferior te da acceso inmediato a tres pestañas dedicadas:

1. **Ledger (Icono de Lista):** Libro contable multi-concierto filtrable por **`OPEN`**, **`SETTLED`** y **`ALL`** (además de selector de fechas como **`ALL TIME`**). Muestra tarjetas resumen de **`PROMOTER / VENUE / TOUR MGR TAKE-HOME`** (neto de la organización), **`BAND PAYOUTS`**, **`CREW PAYOUTS`** y **`CASHBOX & ACTIVE TILLS`** en vivo, con filtrado rápido y **`VIEW SETTLED LEDGER`**.

![Centro de Ledger del Promotor](./assets/promoter-ledger-hub.png)

2. **Calendar / Shows (Icono de Calendario):** Calendario mensual y vista **`2 WEEKS`** codificado por colores (`LIVE SHOW`, `HOLD / PRIVATE EVENT`, `OFF DAY / BLACKOUT` o `DARK DAY`), agenda de **`TODAY`** con **`+ ADD`** (`New Schedule Item`), buscador de próximos eventos y pasados, y acceso directo a los **Event Details** multibanda.

![Calendario de Conciertos del Promotor](./assets/promoter-shows-calendar.png)

3. **Staff (`Staff & Box Office Tills` — Icono de Caja Registradora):** Gestiona accesos de personal de taquilla y **Terminales de Hardware (`HARDWARE TERMINAL`)** emparejados. Pulsa **`+ ADD TILL`** para dar de alta personal mediante un `6-character Till Code`, emparejar dispositivos de puerta dedicados (**`QR / RE-PAIR`**), revisar turnos de efectivo activos (**`CHECK IN / CASH DROP`**) o desvincular dispositivos (**`UNPAIR`**) en cualquier momento.

![Personal y Cajas de Taquilla del Promotor](./assets/promoter-staff-tills.png)

---

## 2. Cuenta de Comercio Dedicada, Ajustes y `6-Character Till Codes`

Aunque no seas una banda de varios músicos, BandMath aprovisiona automáticamente una **Cuenta de Comercio y Cashbox** dedicada para cada espacio **`Promoter`**, **`Venue`** y **`Tour Manager`**.

Abre **`Menu (≡)` → `Settings`** para alternar entre Ajustes de la Organización (**`VENUE SETTINGS` / `PROMOTER SETTINGS`**) y **`USER SETTINGS`** (donde los operadores comerciales también pueden elegir su **`Organization Role Badge`**: **`VENUE`**, **`PROMOTER`** o **`TOUR MANAGER`**):
* **Perfil e Información de Contacto:** Guarda el nombre de la organización, ciudad/ubicación, persona de contacto y teléfono.
* **Comercio y Facturación (`Stripe Payouts Connected`):** Conecta Stripe para reclamar la venta anticipada de entradas online y aceptar pagos sin contacto **Tap to Pay** en puerta con **0% de comisión de plataforma de BandMath**. Gestiona tu plan (**`€99/mo`** Promoter / Venue / Tour Manager Merchant hasta 200 entradas digitales/evento, **`€249/mo`** Pro para salas de `200+` de aforo y festivales, o el pase fundador **`€100`** **`BOOTSTRAPPER LIFETIME`**) en `account.itsbandmath.com`.
* **`Base Currency` (`HOME CURRENCY 🔒 LOCKED`):** Se bloquea en tu Moneda Local en cuanto comienza la actividad contable.

![Insignia Organization Role Badge en User Settings](./assets/external-user-settings.png)

* **`STAFF / DOOR DEVICE ASSIGNMENT` (`JOIN ORGANIZATION WITH TILL CODE`):** En **`USER SETTINGS`**, el personal de puerta o taquillero contratado puede introducir un **código de caja de 6 caracteres (`6-character Till Code`)** para vincular su propio teléfono directamente como **`DOOR STAFF / BOX OFFICE`** sin tocar pagos administrativos ni cuentas bancarias.

![Ajustes de Personal de Puerta e Introducción de Till Code](./assets/door-staff-settings.png)

:::note Creación de Conciertos y Participación en Liquidaciones Gratis
Cualquier espacio gratuito de **Promoter**, **Venue**, **Tour Manager** o **Band** puede crear conciertos, compartir Códigos de Show de 6 caracteres, programar `Holds` y `Dark Days`, y ejecutar todo el cálculo de liquidación en **The Closing Room** a coste cero. Solo se requiere una suscripción Merchant y cuenta Stripe conectada para procesar pagos con tarjeta en vivo (venta anticipada online o Tap to Pay).
:::

---

## 3. Flujo Principal la Noche del Concierto

### Paso 1: Crea Reservas (`Holds`) o Conciertos en tu Calendario
* **Reservar una Fecha (`Hold`):** Pulsa **`+ ADD`** en cualquier fecha del calendario (`New Schedule Item`) para registrar un **`DATE HOLD`** o **`OFF DAY`** (`DARK DAY`), definir repeticiones (`ONCE`, `WEEKLY`, `2 WEEKS`, `MONTHLY`) y guardar datos de contacto del agente/sala y notas de producción.
* **Crear un Concierto e Invitar Bandas / Salas:** Crea el evento en directo directamente (configurando tarifas de entradas, tipo impositivo y cartel). BandMath genera un **Código de Invitación de Banda de 6 Caracteres (`6-Character Band Invite Code`)** único para cada franja de banda en **`BILL & INFO`** (las bandas se unen mediante **`Events` → `JOIN SHOW`**), además de un **`VENUE INVITE CODE`** al pulsar la fila **`VENUE`** en **`BILL & INFO` → `SHOW CALL SHEET`** si todavía no hay ningún espacio de Sala conectado.

![Calendario de Shows de Tour Manager](./assets/tm-shows-calendar.png)

### Paso 2: Asigna Terminales y Personal de Puerta
Empareja un teléfono dedicado para puerta mediante **`Staff & Box Office Tills` → `QR / RE-PAIR`** (en la pantalla de inicio de sesión del teléfono de puerta, pulsa **`PAIR AS DOOR / BOUNCER TERMINAL`** y escanea el código QR o escribe el **Código de Emparejamiento de Terminal de 6 Caracteres (`6-Character Terminal Pairing Code`)**), o asigna personal con cuenta propia mediante **`+ ADD TILL`** (`Settings` → `USER SETTINGS` → `JOIN ORGANIZATION WITH TILL CODE`). Los organizadores auditan el fondo inicial de cambio y las ventas en vivo de efectivo/tarjeta de cada caja dentro de **`Event Details` → `TICKETS` → `SHIFT REPORTS`** o **`Staff & Box Office Tills` → `CHECK IN / CASH DROP`**.

### Paso 3: Reclama la Venta Online y Rastrea la Atribución
Pulsa **`Claim Online Ticketing`** dentro de la pestaña **Tickets** (cambiable mientras haya `0` entradas vendidas; bloqueado permanentemente al venderse la entrada n.º 1). Comparte **`Black QR Code`**, **`White QR Code`** o enlaces con seguimiento **`?ref=`** para cada banda, promotor, sala y tour manager directamente desde **`Share Ticket Link`**.

### Paso 4: Configura Hojas de Trato (`Deal Sheets`), Liquida la Sala y Envía Cierres por Email
Dentro de la pestaña **`DEAL SHEET`** de **Event Details**:
* Usa **`SWITCH`** (`Deal sheet X of Y`) para alternar entre la vista maestra de la Sala/Promotor y cada banda del cartel.
* Añade garantías **`$ FLAT FEE`** o **Comisiones de Merch de la Sala (`Hall Fees`)** por categoría de merch *(la hoja `MERCH CUTS` se desbloquea automáticamente en los Deal Sheets de `Promoter`, `Venue` y `Tour Manager` en cuanto al menos una banda con categorías de merch se une al cartel)*, personaliza la ventana de merch (**Merch Window**: `Evening 3 PM – 4 AM`, `Weekend Festival 48h`, etc.) y registra pagos mediante **Band Bank** o **Cashbox (la caja física de esta noche)**.
* Pulsa **`Email Final Closing Receipts`** para enviar liquidaciones desglosadas con privacidad por rol a la Sala, Tour Manager, Promotor y cada banda del cartel.

Para conocer toda la mecánica multibanda, continúa en [Crear y Unirse a Conciertos Multibanda](../Events_and_Closing_Room/01_Creating_and_Joining_Shows.md).
