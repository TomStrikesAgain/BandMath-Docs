# La Compra de Miembro "A Coste" (`At-Cost`)

**El Escenario:**
Un miembro de la banda quiere comprar una de las camisetas de la banda para sí mismo, pero solo quiere pagar el coste mayorista (por ejemplo, imprimir la camiseta cuesta $5, pero se vende al público por $25). Quiere llevarse la camiseta, asegurarse de que el inventario siga siendo exacto y reembolsar correctamente al resto de la banda el coste mayorista.

**La Pesadilla:**
En una hoja de cálculo, tendrías que descontar manualmente el inventario, calcular la base de coste y luego inyectar de algún modo una deuda de $5 para ese miembro específico sin inflar tus cifras de ventas brutas minoristas.

**La Solución BandMath (El Cobro POS "At Cost"):**
Como BandMath gestiona el inventario y el enrutamiento por partida doble sin fisuras, esto se procesa exactamente igual que una venta normal a un fan, pero utilizando el selector integrado "At Cost".

1. Ve al **Punto de Venta (`POS`)** y añade la camiseta al carrito.
2. Debajo de Merch Total, cambia el selector de precios de **Retail** a **At Cost**. Esto reduce automáticamente el total del carrito para que coincida con el coste mayorista exacto de los artículos.
3. Pulsa **Cash**, asegúrate de que el miembro de la banda activo sea la persona que se lleva la camiseta y pulsa **Go!** para finalizar el cobro.
*Nota: No hace falta que cambie de manos ningún efectivo físico.*

![Selector POS At Cost](./assets/pos-at-cost-toggle.png)

**Por qué funciona a la perfección:**
* **Inventario y Analíticas:** El sistema POS descuenta automáticamente la camiseta del inventario y registra la venta en $5. Esto garantiza que el ROI y los márgenes de beneficio del Analizador de Ventas (`Sales Analyzer`) sigan siendo 100% exactos (no parece que se haya "perdido" ni robado una camiseta).
* **El Enrutamiento de Liquidación:** El algoritmo registra que el miembro de la banda "recaudó" $5 en efectivo. Como no se metió dinero real en ninguna caja fuerte, ese miembro tiene personalmente los $5. El algoritmo repartirá automáticamente esos $5 de ingresos entre la banda, lo que significa que el miembro pasará a "deber" efectivamente al resto de la banda con cargo a su parte, ¡reembolsando a la perfección al grupo el coste de la camiseta!
