# Guía para Comercios: Tap to Pay en iPhone y Android

![Tap to Pay en iPhone](./assets/apple_tap_to_pay_goods.jpg)

Aceptar pagos sin contacto en persona es más fácil que nunca con **Tap to Pay en iPhone** y **Tap to Pay en Android**.

Estas tecnologías convierten tu smartphone habitual en un lector seguro de tarjetas sin contacto. Esto permite a **Bandas (`Bands`)**, **Promotores (`Promoters`)**, **Salas (`Venues`)** y **Tour Managers** aceptar tarjetas físicas de crédito y débito contactless, así como carteras digitales como **Apple Pay** y **Google Pay**, directamente en tu dispositivo—sin lectores externos ni adaptadores.

:::warning Limitación en Giras Internacionales
Por normativa bancaria, Tap to Pay en iPhone y Tap to Pay en Android **solo funcionan en tu país de origen** (el país donde está registrada tu cuenta bancaria de Stripe). Cuando salgas de gira al extranjero, usa [Códigos QR de Stripe](/es/docs/Merch_and_Payments/Stripe_QR_Codes) (**`Pay by QR Code`** en el checkout) para aceptar pagos con tarjeta sin problemas.
:::

## Configurar Tap to Pay

Antes de cobrar tarjetas en el puesto de merch o en puerta:
1. Abre **`Menu (≡)` → `Settings`** (`BAND SETTINGS` o `VENUE / PROMOTER SETTINGS` → `USER SETTINGS`) y conecta tu cuenta de **Stripe Payouts**.
2. Activa Tap to Pay (**`Welcome to Tap to Pay`**) cuando aparezca el aviso—o actívalo desde Ajustes si ves **`Tap to Pay is Not Enabled`** al intentar cobrar.

![Configuración de Bienvenida Tap to Pay](./assets/ttp-welcome.png)

## Vender Merch vs. Vender Entradas en Puerta

Puedes utilizar Tap to Pay en ambos flujos de cobro presencial dentro de BandMath:
* **En Merch Store (Bandas):** Pulsa artículos y tallas en **`Merch Store`**, abre el **Cart** flotante (`SHOPPING CART`) y selecciona **`Card`**.
* **En Taquilla / Puerta (Promoters, Venues, Tour Managers y Bandas):** Abre **`Event Details` → `TICKETS`** (o un Terminal de Hardware emparejado), añade entradas de puerta (**`ADD TICKET`**) y selecciona **`Card`** dentro de **`SHOPPING CART`**. Consulta [POS de Entradas en Puerta, Terminales y Modo Bouncer](/es/docs/Events_and_Closing_Room/Door_Tickets_and_Bouncer_Mode).

![Aviso para Activar Tap to Pay](./assets/enable-ttp-sheet.png)

## Cómo Aceptar un Pago (iPhone)

![Guía para Comercios de Tap to Pay](./assets/ttp-merchant-education.png)

1. Completa el pedido dentro de **`SHOPPING CART`** y selecciona **`Card`**.
2. Muestra tu iPhone al cliente. La pantalla muestra el importe a cobrar, el nombre del comercio y el símbolo de aproximación.
3. Pide al cliente que sujete su tarjeta contactless en horizontal, o su iPhone / Apple Watch, sobre el **borde superior de tu iPhone** encima del símbolo sin contacto.
4. Cuando aparezca la marca de verificación, ¡el pago está completado!

## Cómo Aceptar un Pago (Android)

1. Completa el pedido dentro de **`SHOPPING CART`** y selecciona **`Card`**.
2. Presenta tu teléfono Android al cliente.
3. Pide al cliente que acerque su tarjeta contactless o dispositivo inteligente a la **zona trasera de la antena NFC de tu teléfono**.
4. Cuando se apruebe, ¡la transacción se completará automáticamente!

### Solicitud de PIN (SCA)
Si el banco del cliente exige un PIN (habitual en Europa), la interfaz cambia automáticamente a un teclado PIN seguro para que el fan lo introduzca en pantalla *(requiere una tarjeta sin contacto compatible con PIN online)*.

## Comisiones de Procesamiento {#processing-fees}

Cuando aceptas un pago con Tap to Pay, se procesa a través de Stripe Terminal. Para tarjetas europeas, las comisiones de Stripe se desglosan así:

1. **Comisión Estándar de Transacción (`1.4% + €0.10`):** Comisión habitual de procesamiento de Stripe descontada en el momento de la venta.
2. **Comisión Terminal "Tap on Mobile" (`€0.10`):** Tarifa fija de Stripe por cada toque físico, agrupada y facturada diariamente.
3. **Comisión Antifraude Radar (`€0.05`):** Solo se aplica en transacciones online o tecleadas manualmente (como cobros QR o tarjetas introducidas a mano), nunca en toques contactless físicos.

## Seguridad y Privacidad

* **Cifrado de Extremo a Extremo:** Todas las transacciones sin contacto se cifran y procesan mediante elementos de seguridad hardware de Stripe Terminal / Apple / Google.
* **Cero Datos de Tarjeta Almacenados:** Los números de tarjeta nunca se guardan en tu teléfono ni en los servidores de BandMath.

## Requisitos del Dispositivo

* **iPhone:** iPhone XS o posterior con la última versión de iOS.
* **Android:** NFC activado, Google Play Services activo y **Opciones para desarrolladores desactivadas (OFF)** en Ajustes de Android (Stripe bloquea la seguridad PIN/tap si las Opciones de desarrollador están activadas).

<br />
<small>

[Se aplican términos y condiciones.](/es/docs/Terms_of_Service#apple-disclaimers)

</small>
