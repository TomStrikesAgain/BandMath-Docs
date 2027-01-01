---
sidebar_position: 2
sidebar_label: Tipos de Cuenta y Crear una Banda
---
# Elegir tu Tipo de Cuenta y Crear una Banda

¡Bienvenido a BandMath! Ya sea que toques en una banda independiente de gira, promociones conciertos en clubes locales, gestiones una sala de música independiente o dirijas giras multibanda, BandMath adapta tu espacio de trabajo exactamente a tu rol en el concierto.

## 1. Iniciar Sesión (OTP por Correo sin Contraseña, Google, Contraseña y Emparejamiento de Terminal)

Cuando abres la aplicación BandMath (o visitas **[account.itsbandmath.com](https://account.itsbandmath.com)** para facturación web), puedes iniciar sesión mediante:
* **Verificación por Correo sin Contraseña (Passwordless Email Verification):** Introduce tu dirección de correo electrónico y pulsa **`Continue`** para autenticarte con un código de verificación / OTP por email—ideal durante una prueba de sonido o carga ruidosa.
* **Iniciar sesión con Google (Sign in with Google):** Acceso OAuth en un toque vinculado a tu correo electrónico.
* **Correo + Contraseña:** Inicio de sesión desplegable mediante **`Login with Password`**.
* **`PAIR AS DOOR / BOUNCER TERMINAL`:** Emparejamiento instantáneo por código QR para teléfonos de taquilla y tablets de puerta sin tener que escribir credenciales personales.

![Inicio de Sesión / Registro](./assets/login-screen.png)

## 2. Espacios de Trabajo y Tipos de Cuenta (`Artist`, `Promoter`, `Venue`, `Tour Manager`)

BandMath admite cuatro roles organizativos de espacio de trabajo, además de acceso limitado para personal de puerta y taquilla (**Door / Box Office Staff**):
* **Band / Artist (Predeterminado):** Desbloquea el espacio completo de 5 pestañas para bandas (**Standings**, **Transaction Feed**, **Add Transaction**, **Merch Store**, **Events**), además del Menú Lateral (`≡`) con **Merch Warehouse**, **Setlist Organizer**, **Settings** y **Switch Workspace**.
* **Promoter (Promotor):** Desbloquea un espacio de trabajo específico de 3 pestañas para taquilla y liquidaciones (**Ledger**, **Shows Calendar**, **Staff & Box Office Tills**) pensado para programar carteles, fijar cachés fijos, recaudar taquilla, gestionar terminales de puerta emparejados y emitir hojas de cierre nocturno.
* **Venue (Sala):** Desbloquea el mismo centro ágil de 3 pestañas para operaciones de puerta y liquidación, adaptado al calendario propio de la sala, gastos de sala / comisiones de merch (`Hall Fees`) y cierres de caja.
* **Tour Manager:** Desbloquea el espacio de 3 pestañas para liquidación y producción (*advancing*), gestionando el bote común del concierto (*Shared Show Pot*) en carteles multibanda y verificando los pagos.

:::tip Cambia de Espacio de Trabajo en Cualquier Momento (`Switch Workspace`)
¿Desempeñas varios papeles en tu escena musical local, como tocar el bajo en dos bandas y promocionar noches en salas los fines de semana? Abre el **Menú Lateral (`≡`)** arriba a la derecha y pulsa **`Switch Workspace`** para alternar al instante entre tus perfiles de **Artist**, **Promoter**, **Venue** y **Tour Manager** bajo una sola cuenta. Consulta la [Guía Rápida para Promotores, Salas y Tour Managers](/es/docs/Getting_Started/Venues_and_Tour_Managers) para flujos de organizaciones externas.
:::

## 3. Configurar el Perfil de tu Banda (Alta en 2 Pasos y Logo de la Banda)

Al crear un nuevo espacio de **Banda** (durante el registro o mediante **Create new band**), BandMath te guía por un rápido **asistente de alta en 2 pasos**:
1. **Datos de la Banda y Logo Opcional (`Band Details`):** Introduce el nombre de la banda, tu nombre visible como miembro, elige tu **Moneda Base (`Base Currency`)** (`EUR €`, `USD $`, `GBP £`, etc.) y, opcionalmente, sube un **Logo de la Banda** (`PNG`, `JPG` o `WebP`). Tu logo aparece automáticamente en la parte superior de los **PDFs de Setlist** imprimibles de 1 página de tu banda—y puedes subirlo, cambiarlo o eliminarlo en cualquier momento después desde **`Menu (≡)` → `Settings` → `BAND SETTINGS` → `Band Details`**.
2. **Plantilla y Estatuto de la Banda:** Añade de inmediato a tus compañeros de banda como [Perfiles Sombra](/es/docs/Team_Management/Shadow_Profiles) (cada uno con un código de invitación de 6 caracteres) y revisa las reglas de tu [Band Charter](/es/docs/Getting_Started/The_Band_Charter)—incluido si determinados miembros participan en el reparto de merch.

![Alta de Banda y Logo](./assets/onboarding-new-band.png)

![Estatuto de la Banda (Band Charter)](./assets/band-charter-sheet.png)

:::note La Moneda Local se Bloquea Permanentemente Tras la Primera Actividad (`BASE CURRENCY 🔒 LOCKED`)
BandMath opera todos los libros contables `1:1` en céntimos enteros exactos en tu **Moneda Local (Home Currency)** elegida. Aunque una banda recién creada y vacía te permite revisar la moneda en Ajustes antes de empezar, **en cuanto se registra cualquier transacción, pedido de merch o evento, tu Moneda Base se bloquea permanentemente (`LOCKED`)** para proteger el historial contable, la base de coste de inventario y las liquidaciones de Stripe. Si sales de gira al extranjero, consulta **[Giras Multidivisa (Multi-Currency Touring)](/docs/Touring_Playbooks/cross-border-touring-one-home-currency)**.
:::

## 4. Las Cuentas del Sistema Predeterminadas

Cada nuevo espacio de Banda aprovisiona automáticamente tres cuentas de sistema integradas en tu plantilla para hacer posible la contabilidad de partida doble:
1. **[The Band Bank](/es/docs/Ledger_and_Treasury/The_Band_Bank):** Representa el dinero común guardado en la cuenta bancaria compartida de la banda.
2. **[The Cash Box (`Cashbox`)](/es/docs/Ledger_and_Treasury/The_Cash_Box):** Registra los billetes físicos en tu caja de merch o bolsa de liquidación antes de ingresarlos o cuadrarlos.
3. **[The VAT Bank (`VAT RES.`)](/es/docs/Ledger_and_Treasury/The_VAT_Bank):** Aparta automáticamente el IVA o impuesto sobre ventas recaudado a los fans para que nunca gastes por error dinero de impuestos.

Estas cuentas del sistema no se pueden eliminar y quedan excluidas automáticamente del reparto de gastos entre miembros.

## 5. Cambiar entre Bandas y Organizaciones (`Switch Workspace`)

¡BandMath admite múltiples espacios de trabajo bajo un mismo inicio de sesión! Puedes pertenecer a cualquier combinación de bandas (como miembro activo o Administrador de hasta 5 bandas creadas) junto con espacios de `Promoter`, `Venue` y `Tour Manager`.

Para cambiar de espacio de trabajo activo en cualquier momento:
1. Abre el **Menú Lateral (`≡`)** en la esquina superior derecha.
2. Pulsa **`Switch Workspace`**.
3. Elige cualquier espacio listado (etiquetado claramente como **`ARTIST`**, **`PROMOTER`**, **`VENUE`** o **`TOUR MANAGER`**).

![Selector Switch Workspace](./assets/band-dropdown.png)

## Próximos Pasos

Una vez creado tu espacio de banda, quedas asignado automáticamente como **Admin**. A continuación, arma tu plantilla [invitando a los miembros de tu banda](/es/docs/Getting_Started/Inviting_the_Band).
