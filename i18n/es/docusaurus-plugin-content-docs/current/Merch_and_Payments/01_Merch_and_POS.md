# Almacén de Merch (`Merch Warehouse`) y Puesto de Merch (`Merch Stand`)

BandMath ofrece un ecosistema completo de gestión de mercancía y Punto de Venta (POS) preparado para girar, construido sobre dos espacios conectados: **Merch Warehouse** (dentro del Menú Lateral **`≡`** arriba a la derecha, donde creas tu catálogo, añades lotes de stock y sigues la valoración en tiempo real) y **Merch Store / Merch Stand** (cuarta pestaña en la barra inferior de navegación, donde cobras a los fans en el concierto).

## 1. `CATALOG` (Crear Tipos de Merch y Artículos)

Abre **`Menu (≡)` → `Merch Warehouse` → `CATALOG`** para configurar tu catálogo de gira:

* **Categorías Personalizadas Ilimitadas:** Crea Tipos de Merch ilimitados (**`+ Create Your First Merch Type`** cuando esté vacío, o **`+ Edit Types`** → **Merch Types** / **Modify Merch Types**) para camisetas, vinilos, pósters, gorras, pegatinas y más.
* **Detalles del Artículo Primero, Precio por Lote:** Usa **`Create Item`** para definir los detalles del artículo (nombre, categoría, tallas y diseño cuadrado opcional). Aquí no se pide precio porque **el precio de venta y el coste unitario medio ponderado se introducen durante `+ STOCK`**.
* **Salto Directo a Reposición:** Pulsa **`+ STOCK`** directamente desde cualquier artículo del catálogo cuando llegue una nueva tirada.

![Catálogo de Merch Warehouse](./assets/merch-warehouse-catalog.png)

## 2. `ADD STOCK` (Cantidades por Lote, Precio de Venta y Coste Unitario Medio Ponderado)

Como planchar vinilos o serigrafiar camisetas cambia de precio entre tiradas, BandMath guarda el coste histórico por lotes en la pestaña **`ADD STOCK`**:

* **Coste Exacto por Lote:** Introduce cantidades en **`XS`, `S`, `M`, `L`, `XL`, `XXL`** y **`N/A`** (para gorras, pósters, pegatinas o vinilos), junto con el **Retail price** (PVP) y el **coste unitario medio ponderado** (`Unit price`).
* **ROI Históricamente Exacto:** Cada lote actualiza tu base de coste para que tu **Stock Value**, **Potential Profit** y **ROI** sigan siendo 100 % reales en cada reimpresión.

![Añadir Stock en Merch Warehouse](./assets/merch-warehouse-add-stock.png)

## 3. `Merch Stand` (`Merch Store` — Cobrar a los Fans en el Concierto)

Cuando se encienden las luces de la sala y cincuenta fans se acercan al puesto a la vez, abre la cuarta pestaña (**`Merch Store`**) en tu barra inferior de navegación:

* **Carrito Dinámico en Un Toque:** Filtra por categoría (`T-SHIRT`, `HAT`, `LIGHTER`, etc.) o busca por nombre de diseño. **Pulsa cualquier botón de precio** para añadir esa talla al carrito activo—o **mantén pulsada cualquier fila** para ajustar existencias directo desde la mesa.
* **Botón Flotante de Carrito (`Cart`):** Pulsa el botón azul flotante **Cart** abajo a la derecha cuando estés listo para cobrar al fan.
* **Reserva Atómica de Inventario:** En el instante en que un artículo entra en un carrito activo, BandMath reserva ese stock para que dos compañeros cobrando desde teléfonos distintos nunca vendan por duplicado la última camiseta talla M.

![Panel de Merch Stand](./assets/merch-stand-dashboard.png)

## 4. `POS Checkout Cart` (Tap to Pay, Efectivo, Código QR, A Precio de Coste, Propinas y Recibos)

Dentro del carrito de cobro, registra cada venta limpiamente sin hojas de cálculo:

* **Cobro con Tarjeta (`Tap to Pay`), Efectivo (`Cash`) y `Pay by QR Code`:** Acepta [Tap to Pay en iPhone y Android](/es/docs/Merch_and_Payments/Tap_to_Pay), [Códigos QR de Stripe](/es/docs/Merch_and_Payments/Stripe_QR_Codes) (ideal en giras internacionales—con **`Copy Payment Link`** para compartir directamente el enlace de Stripe Checkout y **`Check Payment Status`** para confirmar el pago y abrir el **diálogo automático de recibo por email**) o [Efectivo Físico](/es/docs/Merch_and_Payments/Accepting_Cash) con selección explícita de custodia (`Cashbox` o miembro de la banda).
* **Compras a Precio de Coste, Propinas y Descuentos:** Alterna entre **Retail** y **At Cost** para compras de miembros, aplica importes de **Discount** personalizados o registra propinas (**Tips**) en el cobro.
* **Recibos por Email al Cliente (`Resend Customer Receipt`):** Recoge el email del comprador (con casilla opcional de **Join Mailing List**) al finalizar el pago, o reenvía el recibo más tarde desde la página **Transaction Detail** del pedido.

![Carrito POS Checkout](./assets/pos-checkout-cart.png)

## 5. `STOCK` (Valor de Inventario en Tiempo Real, Beneficio Potencial, ROI y Recomendaciones)

En **`Menu (≡)` → `Merch Warehouse` → `STOCK`**, BandMath funciona como tu analizador de inventario en tiempo real—calculando el peso financiero, el beneficio potencial y la urgencia de reposición de tus cajas físicas de mercancía:

* **Indicadores Clave (`INVENTORY SUMMARY`):**
  * **Valor del Stock (`STOCK VALUE`):** El coste mayorista total que pagaste por fabricar o estampar las unidades que tienes actualmente en mano.
  * **Beneficio Potencial (`POT. PROFIT`):** El beneficio neto total que generarás cuando cada artículo actualmente en inventario se venda a su precio de venta al público.
  * **Unidades Totales (`TOTAL UNITS`):** Total de unidades físicas en inventario en todas las categorías y tallas.
  * **Retorno de la Inversión (`ROI`):** Rentabilidad esperada sobre el capital según coste actual frente a precio de venta (p. ej., `112.6%` significa que cada `€100` en inventario devuelve `€112.60` de beneficio sobre tu coste).
* **Distribuciones por Tipo de Merch y Talla:** Consulta las unidades totales por tipo de producto (**Merch Type Distribution**, p. ej., `T-shirt: 173 · Lighter: 19 · Hat: 4`) y el recuento agregado de prendas por talla (**Size Distribution (Units)**: `XS`, `S`, `M`, `L`, `XL`, `XXL`) para detectar si faltan tallas M o L antes de cargar la furgoneta.
* **Recomendaciones de Alerta de Stock:** El panel **`Recommendations`** vigila el ritmo de ventas en conciertos recientes y señala los artículos con mayor rotación en riesgo de agotarse (p. ej., *"You only have 4 left. You will run out in 1 show!"*). Ajusta el umbral **`Shows until stock alert`** directamente dentro de la tarjeta según el plazo de entrega de tu imprenta.

![Vista de Stock en Merch Warehouse](./assets/merch-warehouse-stock.png)

## 6. `UPDATE INVENTORY DETAILS` (Ediciones en Gira) y Ventanas de Merch

* **Desglose por Diseño y Edición Rápida:** La sección inferior de **`STOCK`** enumera cada diseño activo y variación de talla con unidades exactas, precios de venta y valor total de venta por fila de talla. Si encuentras una camiseta extra en una caja o necesitas ajustar precios a mitad de gira, **pulsa cualquier fila de artículo** para desplegar la hoja **`UPDATE INVENTORY DETAILS`**—actualizando **`Quantity`**, **`Retail Price`** o **`Unit Cost`** al instante (**`SAVE UPDATES`**).
* **Ventanas Automáticas de Merch del Concierto (`Event Merch Windows`):** No necesitas etiquetar manualmente cada venta de merch a un evento: cada venta en **Efectivo (`Cash`)** o **Tarjeta (`Card`)** cobrada en **Merch Store** (con custodia de efectivo registrada en **`Cashbox`** o en un miembro de la banda) durante la **Ventana de Ventas de Merch (`Merch Sales Time Window`)** del concierto (por defecto `Evening (3 PM – 4 AM)`, o configurable mediante preajustes como `Show Day (12 AM – 4 AM)`, `Full Day (24h)` y `Weekend Festival (48h)`) se vincula y atribuye automáticamente a ese concierto en [The Multi-Band Closing Room](/es/docs/Events_and_Closing_Room/Multi_Band_Closing_Room)—lista para calcular comisiones de sala sobre neto sin impuestos y sin comisiones de Stripe, sin hojas de cálculo manuales.

![Hoja Update Inventory Details](./assets/merch-update-qty.png)
