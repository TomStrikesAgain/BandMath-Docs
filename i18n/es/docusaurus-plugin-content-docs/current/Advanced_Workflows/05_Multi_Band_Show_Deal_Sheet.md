---
sidebar_position: 5
sidebar_label: Hoja de Liquidación Multibanda
---
# Cómo Liquidar una Hoja de Deal Multibanda (Garantía vs. Taquilla)

Liquidar una noche de conciertos multibanda no debería significar discutir sobre servilletas garabateadas o hojas de cálculo rotas a las 2:00 de la madrugada. Ya seas **Promotor**, **Sala**, **Tour Manager** o **Banda**, la **Sala de Cierre (Closing Room)** de BandMath (`Event Details` → **`DEAL SHEET`**) funciona como calculadora de liquidación en vivo y reparto de taquilla—convirtiendo ventas de entradas, garantías fijas, alquiler de sala, comisiones de merch y propinas compartidas en una **Deal Sheet** verificada.

![Hoja de Deal Maestra del Promotor](./assets/closing-room-deal-sheet.png)

:::tip
Todo el flujo principal de Closing Room y liquidación de Deal Sheet en BandMath es **Gratis para Siempre (`€0`)**—explora el desglose completo de funciones en [itsbandmath.com/features](https://itsbandmath.com/features) y los detalles de planes en [itsbandmath.com/pricing](https://itsbandmath.com/pricing).
:::

---

## 1. Elegir la Estructura de Acuerdo: Garantía vs. Porcentaje de Puerta vs. Híbrido

Dentro de **`DEAL SHEET`**, los organizadores configuran los términos exactos de liquidación por banda o acuerdo de sala usando cuatro estructuras admitidas:

* **Garantía (`$ FLAT FEE`):** Un pago mínimo fijo prometido por la **Sala** o **Promotor** independientemente de la asistencia (con preajustes rápidos o importe personalizado). Ideal cuando una banda de gira necesita cobertura predecible para furgoneta, equipo y alojamiento.
* **Reparto de Puerta (`%`):** Un porcentaje sobre los ingresos netos de entradas y taquilla en puerta (después de los impuestos de billettería configurados y las comisiones de procesamiento de Stripe). Ideal para carteles compartidos, showcases locales y noches a riesgo compartido.
* **Híbrido Garantía + Porcentaje de Puerta:** Combina un suelo fijo de **`$ FLAT FEE`** con un porcentaje adicional una vez que la recaudación neta de puerta supera el punto de equilibrio acordado.
* **Alquiler Fijo de Sala (Flat Room Rent):** Deduce un coste fijo de alquiler de sala de los ingresos brutos/netos de taquilla antes de distribuir el resto de los porcentajes entre el promotor y las bandas participantes.

![Hoja de Términos de Garantía Fija](./assets/flat-deal-term.png)

---

## 2. Contabilizar Comisiones de Merch de Sala y Ventanas de Merch

A diferencia de las hojas de cálculo manuales donde los totales de merch se mezclan con el stock de varios días de gira, BandMath vincula automáticamente el merch de la noche del concierto:

1. **Atribución por Ventana de Merch (`Merch Window`):** Cada concierto define una **`Merch Window`** (por defecto de `3:00 PM – 4:00 AM` o personalizada para matinés y festivales). Cada venta de merch en **`Cash`** o **`Card`** registrada dentro de esa ventana fluye directamente al **`MERCH BREAKDOWN`** del concierto.
2. **Cálculo Neto de Comisión de Merch:** Cuando un **Promotor**, **Sala** o **Tour Manager** configura **`MERCH CUTS`** en la **`DEAL SHEET`**, BandMath calcula el porcentaje de sala/promotor sobre los ingresos netos de merch—excluyendo el impuesto sobre las ventas/IVA (`VAT Bank`) y las comisiones de procesamiento de Stripe—para que las bandas nunca paguen comisión de sala sobre impuestos que deben a Hacienda.

![Panel de Comisiones de Merch de Sala](./assets/venue-merch-cuts-sheet.png)

![Desglose de Merch del Concierto](./assets/event-merch-breakdown.png)

---

## 3. Añadir «The Hat» (Bote Compartido y Propinas de Fans)

Cuando un concierto recauda propinas compartidas de fans o un bote colectivo de **Donations** (**The Hat**), BandMath mantiene el dinero de propinas separado de los repartos de entradas sujetos a impuestos y envía la parte de cada banda limpiamente a su **`DEAL SHEET`** sin distorsionar los cálculos de IVA.

![Panel de Libro Mayor y Liquidación del Promotor](./assets/promoter-ledger-hub.png)

---

## 4. Vista Privada Maestra, Bloqueos de Seguridad y Correos de Cierre

* **Deal Sheet Maestra del Organizador vs. Vista Privada de la Banda:** Promotores, Salas y Tour Managers pueden usar **`SWITCH`** entre la Deal Sheet de cada banda y marcar la **`Settlement Checklist`**. Cada banda vinculada ve solo su propia **`PRIVATE DEAL VIEW`** (`Web Ticket Sales`, `Door Sales`, `Venue Merch Cut` y **`TOTAL DEAL PAYOUT`**), manteniendo confidenciales las garantías privadas de otros grupos.
* **Bloqueos de Seguridad y `UNMARK / REVERT`:** Una vez que una parte se marca como **`SETTLED`**, las ediciones financieras quedan bloqueadas para evitar desviaciones posteriores al pago—con un botón explícito **`UNMARK / REVERT`** si realmente se necesita una corrección.
* **Declaraciones Oficiales de Cierre:** Pulsa **`SEND CLOSING STATEMENTS`** para enviar por correo resúmenes/PDF detallados de liquidación a cada banda vinculada y a las bandas visitantes sin cuenta.

![Vista Privada de Deal Sheet de la Banda](./assets/band-deal-sheet.png)

Para recorridos paso a paso en la interfaz, continúa a [La Sala de Cierre Multibanda y Liquidación Nocturna](../Events_and_Closing_Room/04_Multi_Band_Closing_Room.md), o compara planes en [itsbandmath.com/pricing](https://itsbandmath.com/pricing).
