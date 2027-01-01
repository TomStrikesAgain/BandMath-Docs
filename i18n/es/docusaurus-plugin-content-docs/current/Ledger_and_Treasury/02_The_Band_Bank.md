# El Banco de la Banda (`The Band Bank`)

**El Banco de la Banda (`Band Bank`)** es un perfil permanente en BandMath que actúa como equivalente de tu cuenta corriente bancaria real.

BandMath utiliza **Contabilidad Basada en Entidades**. Esto significa que no se limita a calcular un porcentaje fijo sobre el saldo total de tu banco (por ejemplo, "Alice es dueña del 25% de los ingresos totales"). En su lugar, rastrea la participación individual de cada miembro *transacción por transacción*. Por ello, cuando entra dinero en el Band Bank, el Banco pasa a *deber* a cada miembro su parte respectiva de ese depósito.

## Cómo Rastrea la Propiedad

En lugar de esperar hasta final de año para repartir un pastel enorme, BandMath calcula esta deuda al instante. Cada vez que una venta de merch de $100 entra en el Band Bank, el libro mayor registra que el Banco ahora debe a los miembros individuales de la banda su parte específica de esos $100 (usando el algoritmo [Penny Catcher](/es/docs/Ledger_and_Treasury/The_Penny_Catcher) para cuadrar a la perfección las fracciones de céntimo).

El Band Bank no es una cuenta de ahorros donde el dinero simplemente se queda guardado indefinidamente. Ese dinero siempre pertenece a alguien. Como actúa únicamente como un contenedor que custodia el dinero, el importe exacto en dólares o euros que debe a cada miembro se dirige directamente al algoritmo general de liquidación de deudas de BandMath. Esto significa que el saldo del Band Bank simplemente pasa a formar parte de la ecuación final de liquidación.

Cuando llegue el momento de pagar a la banda al final de una gira, solo tienes que mirar los saldos en **Standings** y registrar una **Transferencia (`Transfer`)** desde el Band Bank hacia los miembros individuales para saldar esas deudas exactas.

## Mantenerlo Sincronizado

Aunque el Band Bank no está vinculado digitalmente a tu cuenta bancaria real, su saldo en la aplicación debería mantenerse siempre perfectamente sincronizado con la cantidad real de dinero común que tenéis.

Esto ocurre de dos maneras:
1. **Pagos Automáticos (`Automated Payouts`):** Cuando aceptas una venta digital de merch, los fondos fluyen automáticamente al saldo del Band Bank en cuanto Stripe procesa el pago.
2. **Ingresos Manuales (`Manual Income`):** Cuando una sala os transfiere un caché garantizado (o cualquier otro ingreso que llegue directamente a la cuenta bancaria), lo registras manualmente como una transacción de **Ingreso (`Income`)**. Al establecer el destinatario en el Band Bank y seleccionar a los miembros activos en la sección "Split By", la aplicación sabe que el banco guarda el dinero, pero se lo debe de vuelta a esos miembros específicos.

Al tratar a la banda como su propio perfil, BandMath puede gestionar con elegancia escenarios en los que las hojas de cálculo fallan, como usar los fondos comunes de la banda para pagar a un técnico de sonido local o liquidar la [Caja Física (`Cash Box`)](/es/docs/Ledger_and_Treasury/The_Cash_Box), todo ello manteniendo los saldos personales de todos matemáticamente perfectos.
