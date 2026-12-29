# La Transacción de Merch Incorrecta

**El Escenario:**
Un miembro de la banda tenía prisa en el puesto de merch y cobró por accidente el artículo o la talla equivocada (por ejemplo, marcando una camiseta talla M en lugar de una L). Se dan cuenta del error unos minutos después y necesitan corregirlo.

**La Solución: Ajuste Manual de Inventario**
Tanto si el cliente pagó en Efectivo como con Tarjeta de Crédito, **no debes eliminar la transacción** si el importe total cobrado era correcto. Eliminar en BandMath una transacción pagada con Tarjeta de Crédito no reembolsa automáticamente el cargo en tu procesador de pagos (como Stripe o Square), y no querrás obligar al cliente a volver a pasar su tarjeta ni devolverle efectivo por un simple error de registro de inventario.

Para corregir el error:
1. Deja la transacción tal como está en el Libro Mayor (`Ledger`). El importe financiero coincide perfectamente con el dinero ingresado en tu caja de efectivo o cuenta bancaria.
2. Un Admin debe ir a la página **Merch Inventory** y mantener pulsado el artículo.
3. Ajusta manualmente los recuentos de stock para reflejar la realidad (por ejemplo, suma manualmente `+1` al stock de la camiseta talla M y resta `-1` al stock de la camiseta talla L).

Esto corrige al instante tus recuentos de inventario físico para el resto de la gira sin crear un rastro confuso de transacciones eliminadas en tu libro mayor financiero.
