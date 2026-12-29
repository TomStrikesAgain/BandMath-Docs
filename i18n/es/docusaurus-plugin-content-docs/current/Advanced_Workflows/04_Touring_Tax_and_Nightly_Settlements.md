---
sidebar_position: 4
sidebar_label: Impuestos de Gira y Liquidaciones Nocturnas
---

# Impuestos en Giras de Música en Vivo, IVA de Entradas y Liquidaciones Nocturnas (UE y EE. UU.)

Cuando se encienden las luces tras el bis y todo el mundo se reúne en la oficina de producción para liquidar el concierto, la forma más rápida de que una banda, un promotor o una sala pierdan dinero por accidente es repartir los ingresos **Brutos** sin descontar primero los impuestos al consumo.

Tanto si trabajas con el **Impuesto sobre el Valor Añadido (IVA)** en la Unión Europea y Reino Unido como con el **Impuesto sobre las Ventas (*Sales Tax*)** entre estados en Estados Unidos, el impuesto recaudado de los fans en taquilla o en el puesto de merch **no** es ingreso del concierto: es dinero retenido en depósito para el gobierno.

Esta guía explica cómo funcionan en el mundo real los impuestos de la música en vivo en Europa y Norteamérica, por qué el impuesto de las entradas y el del merch casi nunca tienen el mismo tipo impositivo, y cómo el **Modelo Fiscal de Dos Niveles** de BandMath protege a cada banda, tour manager y sala en la mesa de cierre.

---

## 1. Por Qué Importan los Impuestos en la Mesa de Cierre de la Noche

Cada entrada o camiseta vendida a un fan en una jurisdicción sujeta a impuestos incluye una parte que corresponde a la autoridad fiscal. Para hallar el verdadero **Ingreso Neto (`Net Revenue`)** de una venta con impuestos incluidos, divides el precio bruto entre `1 + Tipo Impositivo`:

```text
Net Revenue = Gross Receipts / (1 + Tax Rate)
Tax Set-Aside = Gross Receipts - Net Revenue
```

### La Trampa del "Reparto Bruto"

Imagina que una sala procesa **€5,350** en venta de entradas en un país con un **7% de IVA en Entradas** (`€5,000` de Ingreso Neto + `€350` de IVA):
* **Si repartes sobre el Bruto (`80% / 20%` de €5,350):** La banda se marcha con €4,280 y la sala se queda €1,070. Al final del trimestre, la sala (como comercio titular que procesó esas ventas) sigue debiendo al gobierno los **€350** íntegros de IVA, lo que deja a la sala con solo €720 (`14.4%` en lugar de `20%`).
* **Si repartes sobre el Neto (`80% / 20%` tras descontar el 7% de IVA):** La reserva fiscal de **€350** se queda con el comercio que procesó las entradas para que pueda pagar al gobierno. Los **€5,000 de Bolsa Neta de Entradas (`Net Ticket Pool`)** restantes se reparten limpiamente: **€4,000** para la banda y **€1,000** para la sala.

### Porcentajes de Merch de la Sala (`15%–25%`)

Exactamente la misma regla se aplica cuando una sala se lleva un porcentaje de las ventas de merchandise de la banda (un "venue merch cut" o "hall fee"):
* Como la banda es el comercio titular en su propio **Puesto de Merch (`Merch Stand`)**, la banda es legalmente responsable de declarar el IVA o impuesto sobre las ventas de cada camiseta vendida, además de asumir las comisiones de procesamiento con tarjeta de Stripe.
* La práctica estándar del sector calcula la comisión de merch de la sala **Neta de Impuestos y Comisiones de Tarjeta**. De lo contrario, ¡la banda estaría pagando a la sala una comisión del 20% sobre dinero de impuestos que pertenece al gobierno y sobre comisiones ya retenidas por Stripe!

:::tip
En BandMath, cada cálculo de liquidación —tanto para **Bolsas de Entradas (`Ticket Pools`)** como para **Porcentajes de Merch de la Sala (`Venue Merch Cuts`)**— descuenta automáticamente primero la reserva fiscal correspondiente y las comisiones de procesamiento con tarjeta, garantizando que ni la banda ni la sala paguen jamás comisiones sobre dinero de impuestos del gobierno.
:::

---

## 2. Cómo Funcionan los Impuestos de Gira en la Unión Europea (UE y Reino Unido)

Según la legislación de IVA de la UE, los conciertos en vivo y las ventas presenciales de merchandise siguen la **Regla del Lugar de Prestación / Entrega**: tanto la entrada al evento (tickets) como los bienes físicos vendidos a los fans en el recinto (merch) tributan a los tipos del país donde está ubicada físicamente la sala.

Al girar por Europa, dos realidades fiscales críticas afectan a casi todas las liquidaciones de conciertos:

### Matiz Crucial de la UE #1: IVA de Entradas ≠ IVA de Merch

Casi todos los estados miembros de la UE tratan el acceso a conciertos en vivo como una actividad cultural protegida con un **tipo de IVA reducido**, mientras que gravan el merchandise físico (camisetas, sudaderas, vinilos, gorras) al **tipo general de bienes**:

| País | IVA de Entradas de Concierto (Tipo Cultural Reducido) | IVA de Merch Físico (Tipo General de Bienes) |
| :--- | :--- | :--- |
| **Alemania** | `7%` | `19%` |
| **Francia** | `5.5%` *(o `2.1%` para primeras funciones calificadas)* | `20%` |
| **Países Bajos** | `9%` | `21%` |
| **Bélgica** | `6%` | `21%` |
| **España** | `10%` | `21%` |
| **Austria** | `13%` | `20%` |
| **Polonia** | `8%` | `23%` |

Debido a esta diferencia, un único "Tipo Impositivo del Concierto" nunca puede liquidar con precisión tanto la taquilla como el puesto de merch en Europa.

### Matiz Crucial de la UE #2: Cabezas de Cartel Sujetos a IVA vs. Teloneros Exentos (`0%` PYME)

En un cartel con varias bandas, distintas bandas sobre exactamente el mismo escenario suelen tener estatus fiscales legales completamente diferentes:
* **Artistas en Gira y Salas Registrados en el IVA:** Las bandas consolidadas y las salas registradas a efectos de IVA deben descontar el `19%–21%` de IVA en sus ventas de merch.
* **Bandas Indie y Teloneras Exentas de IVA (`0%`):** Las bandas emergentes que operan bajo la exención de pequeñas empresas de su país (como la *Kleinunternehmerregelung* de Alemania, la *Franchise en base de TVA* de Francia o el **Régimen Transfronterizo de PYMEs de la UE**) están legalmente **exentas de IVA (`0%`)**. No cobran IVA en su merch y no pueden deducir IVA soportado.

Si una sala de cierre obligara a aplicar un IVA fijo del `20%` a un telonero exento de IVA, reduciría artificialmente su total neto de merch antes de calcular el porcentaje de la sala. A la inversa, si aplicara un `0%` a un cabeza de cartel sujeto a IVA, el cabeza de cartel pagaría de más a la sala a costa de su propia obligación de IVA.

---

## 3. Cómo Funcionan los Impuestos sobre las Ventas en Giras por Estados Unidos

En Estados Unidos no existe un IVA federal. En su lugar, las ventas minoristas se rigen por el **Impuesto sobre las Ventas (`Sales Tax`)** estatal, del condado y municipal (además de **Impuestos Locales de Admisión / Espectáculos** sobre las entradas en determinadas ciudades y estados).

### Nexo de Presencia Física en Gira

Cuando tu banda monta un puesto de merch dentro de una sala en otro estado, vender bienes físicos en persona genera por lo general un **nexo de presencia física** temporal en esa jurisdicción durante la noche del concierto:
* **Variaciones de Tipos Locales:** Un concierto un martes por la noche en Austin, Texas (`8.25%` de impuesto combinado estatal + municipal) tiene un tipo completamente distinto al de un concierto un jueves por la noche en Portland, Oregón (`0%` de impuesto estatal).
* **Exenciones Específicas de Producto:** Algunos estados de EE. UU. eximen la ropa de uso diario (como camisetas y sudaderas) por debajo de cierto umbral en dólares, mientras siguen gravando vinilos, pósteres y accesorios (por ejemplo, Pensilvania, Nueva Jersey, Massachusetts y Nueva York por debajo de `$110`).

### Precios Redondos con Impuestos Incluidos en el Puesto de Merch

Ninguna banda quiere andar dando cambio con monedas en un club oscuro porque una camiseta de `$30` marcó `$32.48` con impuestos. Las bandas en activo de todo EE. UU. fijan los precios de su merch en números limpios y redondos **con impuestos incluidos** (`Camiseta $30`, `Vinilo $40`).

Durante el concierto, los fans pagan precios redondos. Al final de la noche, BandMath utiliza el cálculo con impuestos incluidos (`$30 / 1.0825 = $27.71 Neto`, `$2.29 Reserva Fiscal`) para dirigir la porción exacta de impuestos a tu [VAT Bank](../Team_Management/06_The_VAT_Bank.md) y calcular el porcentaje de merch de la sala estrictamente sobre tus `$27.71` de ingreso neto.

---

## 4. Cómo Modela Esto BandMath con Limpieza: Transparencia en Dos Niveles

Para soportar tanto las reglas de IVA reducido en entradas / general en merch de la UE como los carteles con varias bandas de distintos estatus fiscales, BandMath separa la tributación del concierto en dos niveles independientes y transparentes:

### Nivel 1: Tipo Impositivo Estandarizado de Entradas del Evento

El impuesto de entradas se aplica al acceso a un evento concreto en una sala concreta, por lo que está estandarizado en todo el concierto:
1. **Configurado de Antemano en el Evento:** El Organizador del Evento (Sala, Tour Manager o Banda Promotora) establece el **Tipo Impositivo de Entradas del Evento (`Event Ticket Tax Rate`)** al crear o editar el evento.
2. **Visible en la Cabecera del Evento:** Todos los participantes del cartel pueden ver la insignia activa del impuesto de entradas (por ejemplo, **`[ TICKET TAX 7% ]`**) directamente en la Cabecera del Evento, y el organizador puede ajustarlo antes de bloquear la liquidación final.
3. **Protege a Cada Recaudador de Entradas:** Cada entrada vendida para ese evento —ya sea una preventa online o una Entrada en Puerta cobrada en efectivo o con Tap to Pay por la Sala, el Tour Manager o cualquier Banda— utiliza ese mismo **Tipo Impositivo de Entradas del Evento** acordado. Quien procesó la venta de la entrada retiene la reserva fiscal exacta en su propia cuenta para no quedarse corto al presentar impuestos, mientras que la **Bolsa Neta de Entradas (`Net Ticket Pool`)** pasa a la Sala de Cierre (`Closing Room`) para el reparto.

### Nivel 2: Tipo Impositivo de Merch por Banda con Transparencia en la Hoja de Acuerdo (`Deal Sheet`)

Como cada banda es el comercio titular legal de su propio merchandise, cada banda controla su propio **Tipo Impositivo de Merch (`Merch Tax Rate`)** dentro de sus **Band Settings** (o directamente desde su tarjeta **Show Call Sheet**):
1. **Enrutamiento Automático al VAT Bank:** Siempre que una banda vende merch en el **Merch Stand** durante un concierto, su Tipo Impositivo de Merch configurado aparta automáticamente la obligación fiscal en el [VAT Bank](../Team_Management/06_The_VAT_Bank.md) de su banda dentro de **Standings**.
2. **Transparencia en la Hoja de Ruta y Hoja de Acuerdo:** En una sala de cierre con varias bandas, una sala o promotor nunca debería tener que adivinar por qué dos bandas con ventas brutas de merch similares tienen cifras netas diferentes. BandMath imprime el Tipo Impositivo de Merch declarado por cada banda directamente en:
   * Su **Tarjeta de Información de Show Call Sheet** (visible para el Responsable de Cierre y la banda).
   * Cada línea de porcentaje de merch de la **Deal Sheet**, mostrando el cálculo exacto a la vista (por ejemplo, `15% of €228.77 (Net of 19% VAT & Stripe)` para un cabeza de cartel sujeto a IVA, o `15% of €142.50 (0% VAT · Net of Stripe)` para un telonero exento de IVA).

:::note
¿Necesitas cambiar el Tipo Impositivo de Merch de tu banda al cruzar una frontera en gira? Actualiza tu tipo impositivo en **Band Settings** antes de abrir tu Puesto de Merch esa noche, y BandMath aplicará el nuevo tipo a las ventas y a la Deal Sheet de esa noche sin alterar ninguno de tus conciertos anteriores.
:::
