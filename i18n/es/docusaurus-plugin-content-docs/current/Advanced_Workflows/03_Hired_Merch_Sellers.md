# Trabajar con Vendedores de Merch Contratados

Si tu banda contrata con frecuencia a trabajadores locales por horas para vender merchandise en los conciertos, puede parecer complicado llevar el control de sus cajas de efectivo y ventas con tarjeta de crédito. Sin embargo, puedes controlar a la perfección su custodia del efectivo sin necesidad de invitar a trabajadores temporales a tu espacio de trabajo de BandMath usando sus números de teléfono o correos electrónicos personales.

En su lugar, recomendamos configurar cuentas genéricas dedicadas de tipo "Merch Station".

## 1. Crear Cuentas Genéricas

En lugar de invitar a la persona individual, un Admin puede crear un **Perfil Activo (`Active Profile`)** genérico para el puesto de merch.

1. Crea una dirección de correo ficticia o usa un alias de la banda (por ejemplo, `merch1@tubanda.com`).
2. Genera un código de invitación desde la página **Band Settings** para un nuevo miembro llamado "Merch Station 1".
3. Descarga la app BandMath en tu iPad o dispositivo móvil dedicado al merch.
4. Usa el correo ficticio para crear una cuenta y unirte a la banda con el código de invitación.
5. Ahora el dispositivo puede permanecer conectado permanentemente a esta cuenta genérica.

:::tip

Si montas varios puestos de merch en recintos grandes, puedes crear "Merch Station 2", "Merch Station 3", etc., cada uno con su propio dispositivo.

:::

## 2. Trabajar en el Puesto (POS)

Durante el concierto, el vendedor contratado usa el POS en su dispositivo dedicado igual que cualquier otro miembro de la banda.

* **Ventas en Efectivo:** Cuando el vendedor registra una venta en efectivo, BandMath atribuye automáticamente ese efectivo al perfil "Merch Station 1". En el libro mayor, Merch Station 1 ahora "debe" ese efectivo a la banda porque lo tiene físicamente en su caja.
* **Ventas con Tarjeta de Crédito:** Cuando registra una venta con tarjeta, el dinero va directo a tu Band Bank (o a la cuenta conectada de Stripe/banco). Las transacciones con tarjeta de crédito no afectan al saldo de efectivo físico del vendedor en BandMath.

## 3. Entrega de Efectivo al Final de la Noche

Al terminar la noche, toca cuadrar la caja y recoger el efectivo. El libro mayor de BandMath mostrará exactamente cuánto efectivo se supone que tiene "Merch Station 1" según sus ventas en efectivo.

1. El vendedor contratado cuenta su caja de efectivo y entrega físicamente el dinero a un miembro de la banda o al Tour Manager.
2. En BandMath, registra una transacción de **Transferencia (`Transfer`)**:
   * **Quién Pagó (`Who Paid`):** Merch Station 1
   * **Quién Debe (`Who Owes`):** Tour Manager (o quien haya recogido el efectivo)
   * **Importe (`Amount`):** El efectivo total entregado (por ejemplo, $500)
3. **La Magia:** Esto deja a cero al instante el saldo de Merch Station (ya no debe nada a la banda) y transfiere la custodia de ese efectivo al Tour Manager, ¡quien ahora es responsable de ingresarlo o guardarlo a salvo!

:::note

Como a los vendedores contratados se les paga por separado (por ejemplo, por horas mediante un pago posterior), su remuneración está completamente desvinculada del cuadre nocturno de la caja de merch. Cuando finalmente les pagues, simplemente puedes registrarlo como un Gasto (`Expense`) estándar pagado por el Band Bank.

:::
