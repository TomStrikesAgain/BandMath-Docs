# Puesto de Merch (`Merch Stand`) y `Merch Warehouse`

BandMath ofrece un ecosistema completo de gestión de mercancía y Punto de Venta (POS) preparado para girar, construido sobre dos espacios conectados: **Merch Warehouse** (dentro del Menú Lateral **`≡`** arriba a la derecha, donde gestionas valoración de inventario, entradas de stock y catálogo) y **Merch Store / Merch Stand** (cuarta pestaña en la barra inferior de navegación, donde cobras a los fans en el concierto).

## 1. El Almacén de Merch (`Merch Warehouse`: `STOCK`, `ADD STOCK` y `CATALOG`)

Abre **`Menu (≡)` → `Merch Warehouse`** para controlar toda la trastienda de tu gira mediante tres pestañas dedicadas:

* **`STOCK` (Valoración de Inventario y Alertas de Reposición):** Consulta tu **Stock Value** total, **Potential Profit** (beneficio potencial), **Total Units**, **ROI** esperado, **Distribuciones por Tipo y Talla** y **Recommendations** automáticas que avisan de los artículos con mayor rotación (`Shows until stock alert`). Consulta la guía completa en [Merch Warehouse e Inventory Analyzer](./04_Inventory_Analyzer.md).
* **`ADD STOCK` (Coste Histórico por Lotes):** Como planchar vinilos o serigrafiar camisetas cambia de precio entre tiradas, BandMath guarda el **Unit price** (coste) y **Retail price** (PVP) exactos de cada lote en **`XS`, `S`, `M`, `L`, `XL`, `XXL`** y **`N/A`** (para gorras, pósters, pegatinas o vinilos) para mantener métricas de ROI 100% reales.
* **`CATALOG` (Categorías y Diseños Personalizados):** Crea Tipos de Merch ilimitados (**`+ Create Your First Merch Type` / `+ Edit Types`** → **Merch Types** / **Modify Merch Types**), sube diseños cuadrados para cada modelo, renómbralos o salta directo a **`+ STOCK`** desde cualquier artículo.

## 2. La Tienda de Merch (`Merch Store` — Sistema POS)

Cuando se encienden las luces de la sala y cincuenta fans se acercan al puesto a la vez, la velocidad lo es todo:

* **Carrito Dinámico en Un Toque:** Filtra por categoría (`T-SHIRT`, `HAT`, `LIGHTER`, etc.) o busca por nombre de diseño. **Pulsa cualquier botón de precio** para añadir esa talla al carrito activo—o **mantén pulsada cualquier fila** para ajustar existencias directo desde la mesa.
* **Botón Flotante de Carrito (`Cart`):** Pulsa el botón azul flotante **Cart** abajo a la derecha cuando estés listo para cobrar al fan.
* **Reserva Atómica de Inventario:** En el instante en que un artículo entra en un carrito activo, BandMath reserva ese stock para que dos compañeros cobrando desde teléfonos distintos nunca vendan por duplicado la última camiseta talla M.
* **Cobro con Tarjeta (`Tap to Pay`), Efectivo (`Cash`) y `Pay by QR Code`:** Acepta [Tap to Pay en iPhone y Android](../Accept_Payments/01_Tap_to_Pay.md), [Códigos QR de Stripe](../Accept_Payments/02_Stripe_QR_Codes.md) (ideal en giras internacionales) o [Efectivo Físico](../Accept_Payments/03_Accepting_Cash.md) con selección explícita de custodia (`Cashbox` o miembro de la banda).
* **Compras a Precio de Coste, Propinas y Descuentos:** Alterna entre **Retail** y **At Cost** para compras de miembros, aplica importes de **Discount** personalizados o registra propinas (**Tips**) en el cobro.
* **Recibos por Email al Cliente (`Resend Customer Receipt`):** Recoge el email del comprador (con casilla opcional de **Join Mailing List**) al finalizar el pago, o reenvía el recibo más tarde desde la página **Transaction Detail** del pedido.

![Carrito POS Checkout](./assets/pos-checkout-cart.png)

## 3. Vincular Ventas de Merch en Efectivo y Tarjeta a un Concierto (`Event Merch Windows`)

No necesitas etiquetar manualmente cada venta de merch a un evento: cada venta en **Efectivo (`Cash`)** o **Tarjeta (`Card`)** cobrada en **Merch Store** (con custodia de efectivo registrada en **`Cashbox`** o en un miembro de la banda) durante la **Ventana de Ventas de Merch (`Merch Sales Time Window`)** del concierto (por defecto `Evening (3 PM – 4 AM)`, o configurable mediante preajustes como `Show Day (12 AM – 4 AM)`, `Full Day (24h)` y `Weekend Festival (48h)`) se vincula y atribuye automáticamente a ese concierto en [The Multi-Band Closing Room](../Events_and_Closing_Room/04_Multi_Band_Closing_Room.md)—lista para calcular comisiones de sala sobre neto sin impuestos y sin comisiones de Stripe, sin hojas de cálculo manuales.
