# Almacén de Merch (`Merch Warehouse`) e `Inventory Analyzer`

Accesible directamente desde el **Menú Lateral (`≡`) → `Merch Warehouse`**, la pestaña **`STOCK`** funciona como tu **Analizador de Inventario (`Inventory Analyzer`)** en tiempo real—calculando el peso financiero, el beneficio potencial y la urgencia de reposición de tus cajas físicas de mercancía.

![Vista de Stock en Merch Warehouse](./assets/merch-warehouse-stock.png)

## Indicadores Clave (`INVENTORY SUMMARY`)

En la parte superior de **Merch Warehouse → `STOCK`**, BandMath calcula una instantánea global en vivo de tu stock de gira:

* **Valor del Stock (`STOCK VALUE`):** El coste mayorista total que pagaste por fabricar o estampar las unidades que tienes actualmente en mano.
* **Beneficio Potencial (`POT. PROFIT`):** El beneficio neto total que generarás cuando cada artículo actualmente en inventario se venda a su precio de venta al público.
* **Unidades Totales (`TOTAL UNITS`):** Total de unidades físicas en inventario en todas las categorías y tallas.
* **Retorno de la Inversión (`ROI`):** Rentabilidad esperada sobre el capital según coste actual frente a precio de venta (p. ej., `112.6%` significa que cada `€100` en inventario devuelve `€112.60` de beneficio sobre tu coste).

## Distribuciones por Tipo de Merch y Talla

Justo debajo del resumen financiero, BandMath desglosa el total de unidades en:
* **Merch Type Distribution:** Unidades totales por tipo de producto (p. ej., `T-shirt: 173 · Lighter: 19 · Hat: 4`).
* **Size Distribution (Units):** Recuento agregado de prendas por talla (`XS`, `S`, `M`, `L`, `XL`, `XXL`) para detectar si faltan tallas M o L antes de cargar la furgoneta.

## Recomendaciones de Alerta de Stock (`Recommendations`)

El panel **`Recommendations`** vigila el ritmo de ventas en conciertos recientes y señala referencias en riesgo de agotarse (p. ej., *"You only have 4 left. You will run out in 1 show!"*). Ajusta el umbral **`Shows until stock alert`** directamente dentro de la tarjeta según el plazo de entrega de tu imprenta.

## Desglose por Diseño y Edición Rápida (`UPDATE INVENTORY DETAILS`)

La sección inferior de **`STOCK`** enumera cada diseño activo y variación de talla con unidades exactas, precios de venta y valor total de venta por fila de talla.

Si encuentras una camiseta extra en una caja o necesitas ajustar precios a mitad de gira, **pulsa cualquier fila de artículo** para desplegar la hoja **`UPDATE INVENTORY DETAILS`**—actualizando **`Quantity`**, **`Retail Price`** o **`Unit Cost`** al instante (**`SAVE UPDATES`**).

![Hoja Update Inventory Details](./assets/merch-update-qty.png)
