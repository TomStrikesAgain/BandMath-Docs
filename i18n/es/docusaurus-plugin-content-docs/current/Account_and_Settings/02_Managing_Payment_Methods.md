# Gestión de Métodos de Pago

BandMath colabora con **Stripe** para gestionar de forma segura todos los datos de facturación y suscripción. Esto garantiza que la información de tu tarjeta de crédito nunca se almacene directamente en los servidores de BandMath.

## Actualizar tu Tarjeta de Crédito

Si tu tarjeta de crédito ha caducado o simplemente quieres cambiar la facturación a otra tarjeta, puedes hacerlo a través del Portal de Clientes de Stripe.

1. Entra en **[account.itsbandmath.com](https://account.itsbandmath.com)** en tu navegador web.
2. Inicia sesión y selecciona **Manage Subscription**.
3. Esto abrirá el Portal de Clientes seguro de Stripe.
4. En la sección **Payment Methods**, puedes añadir una tarjeta nueva, eliminar una tarjeta antigua o establecer un nuevo método de pago predeterminado.

![Portal de Clientes de Stripe](./assets/stripe-customer-portal.png)

## Pagos Fallidos

Si falla un pago recurrente de suscripción, Stripe intentará volver a realizar el cobro automáticamente unos días después. Recibirás una notificación por correo electrónico pidiéndote que actualices tu método de pago.

Si el pago sigue fallando tras varios reintentos, el espacio de trabajo de tu banda pasará automáticamente al plan gratuito/básico hasta que se resuelva el problema de pago.
