# Códigos QR de Stripe (`Pay by QR Code`)

El **Pago por Código QR de Stripe (`Stripe QR Code Checkout`)** de BandMath ofrece una forma rápida y fiable de aceptar pagos con tarjeta, Apple Pay y Google Pay desde el propio teléfono del fan sin depender de hardware NFC sin contacto. También es el método obligatorio con tarjeta para [Giras Multidivisa](/docs/Touring_Playbooks/cross-border-touring-one-home-currency) cuando tu banda toca fuera de su país de origen, ya que Tap to Pay está restringido al país de tu banco en Stripe.

## Cómo Funciona

Al cobrar un pedido de merch o una entrada en puerta dentro de **`SHOPPING CART`**:
1. Prepara el pedido en **Merch Store** (o en el POS de **Door Ticket**) y abre **`SHOPPING CART`**.
2. Pulsa el botón **`Pay by QR Code`** justo debajo de los métodos de pago **`Card`** y **`Cash`**.
3. BandMath genera un código QR de pago único con validez de 30 minutos directamente en tu pantalla (junto con **`Copy Payment Link`** si quieres enviar el enlace de pago al fan por SMS o mensaje).
4. El fan escanea el código QR con la cámara de su móvil (o abre el enlace copiado) y completa el pago en Stripe Hosted Checkout con **Apple Pay**, **Google Pay** o tarjeta.

![Pay by QR Code en Shopping Cart](./assets/pos-checkout-cart.png)

## Sincronización en Tiempo Real y Confirmación

La app BandMath escucha confirmaciones en directo mediante webhooks de Stripe:
* En cuanto el fan termina de pagar en su móvil, BandMath cierra automáticamente el modal del QR, descuenta el inventario (o valida/emite las entradas), abona en **`Band Bank`** y **`VAT RES.`** y abre el **diálogo automático de recibo por email** para enviar el recibo al instante.

### Comprobar Estado del Pago (`Check Payment Status` como Respaldo)

En sótanos o clubes con mala cobertura Wi-Fi, el evento en vivo puede llegar con algo de retraso respecto a la confirmación del fan. Si el fan te muestra la pantalla de pago completado, pulsa **`Check Payment Status`** dentro del modal del QR para consultar el estado del pedido directamente; al confirmarse, BandMath completa la venta y abre el **diálogo automático de recibo por email**.

## Cancelar un Pedido

Si un fan cambia de opinión o abandona la cola antes de pagar, cierra el modal del código QR. BandMath llama inmediatamente a la API de Stripe para **invalidar explícitamente esa sesión de cobro**, evitando que el fan pueda pagar un enlace QR caducado o abandonado después de marcharse.
