# El Banco de IVA (`VAT Bank`)

Si el [Banco de la Banda (`Band Bank`)](/es/docs/Ledger_and_Treasury/The_Band_Bank) es un equivalente de tu cuenta corriente compartida, el **Banco de IVA (`VAT Bank`)** es un equivalente de Hacienda o la autoridad fiscal.

Es un perfil sombra invisible y aprovisionado automáticamente, diseñado para registrar las obligaciones fiscales. No representa una cuenta bancaria física ni una caja metálica de efectivo: representa la realidad de que, al final de la temporada de giras, alguien tendrá que hacer el pago de impuestos a la autoridad fiscal.

## El Inverso del Banco de la Banda

El Banco de IVA funciona exactamente a la inversa que el Banco de la Banda dentro de nuestro sistema de Contabilidad Basada en Entidades:

* **Banco de la Banda (`Band Bank`):** El *Banco* guarda el dinero físico o digital, lo que significa que el Banco **debe** dinero a los miembros individuales de la banda por sus respectivas participaciones.
* **Banco de IVA (`VAT Bank`):** Los *Miembros* guardan el efectivo físico (cobrado en el puesto de merch), pero un porcentaje de ese dinero en realidad no les pertenece. Por lo tanto, los Miembros **deben** ese dinero al Banco de IVA.

## Cómo Funciona en la Práctica

Cuando das conciertos en regiones donde estás obligado a declarar el IVA (Impuesto sobre el Valor Añadido) o impuestos sobre las ventas (*sales tax*), estás recaudando ese impuesto de los fans en nombre del gobierno.

1. **Recaudar el Impuesto:** A medida que registras transacciones o liquidas las ventas nocturnas de merch, cualquier impuesto recaudado se asigna al perfil del Banco de IVA.
2. **Acumular la Deuda:** Como el dinero físico del concierto se entregó a los miembros de la banda (o se ingresó en la cuenta corriente), el libro mayor registra que los miembros ahora *deben* al Banco de IVA ese impuesto recaudado.
3. **Realizar el Pago Fiscal:** A lo largo de la gira, el Banco de IVA acumulará un saldo positivo en **Standings** (porque todos le deben dinero). Al final del trimestre o de la gira, cuando presentes tus impuestos, quien realice físicamente el pago al gobierno simplemente registra una **Transferencia (`Transfer`)** por el importe del impuesto y asigna al Banco de IVA como **beneficiario (`payee`)**.

Si el dinero para pagar el impuesto sale de la cuenta corriente compartida, se registra al **Band Bank** como **pagador (`payer`)**. Si un miembro (como Charlie) paga el impuesto de su propio bolsillo, se registra a Charlie como **pagador (`payer`)**. Esto deja el saldo del Banco de IVA a cero al instante, y quien realizó el pago recibe el crédito correspondiente por haber cubierto la obligación fiscal de la banda mediante el sistema estándar de liquidación automática de deudas.

## Configurar tu Tipo Impositivo

Puedes actualizar el tipo impositivo activo de tu banda en cualquier momento yendo a la página **Band Settings** y buscando en **Financial Settings**.

* Si dejas tu tipo impositivo en **0%**, nunca tendrás que lidiar con el Banco de IVA y permanecerá inactivo.
* Si quieres usar el Banco de IVA para hacer seguimiento de tus obligaciones fiscales, simplemente introduce ahí tu tipo impositivo local y BandMath calculará y dirigirá automáticamente los fondos correspondientes.

## La Alternativa de Stripe Tax

Si dependes en gran medida de las transacciones digitales, tienes la opción de usar los servicios fiscales integrados de Stripe. [Stripe Tax](https://stripe.com/docs/tax) calcula, recauda y declara automáticamente el impuesto sobre las ventas y el IVA según la ubicación de tu cliente.

Sin embargo, antes de activar Stripe Tax, debes tener en cuenta lo siguiente:

* **Transacciones en Efectivo:** Stripe Tax solo supervisa las transacciones digitales procesadas a través del terminal de Stripe. No puede calcular ni rastrear la obligación fiscal de las ventas en efectivo registradas en el puesto de merch.
* **Doble Imposición en el Libro Mayor:** Si activas Stripe Tax en tu cuenta de comercio *y* configuras un tipo impositivo en BandMath, tus libros sufrirán esencialmente una "doble imposición". BandMath deducirá el impuesto para el Banco de IVA, mientras que Stripe deducirá el impuesto por separado para su propio sistema de cumplimiento.
* **Desconexión en la Liquidación de Deudas:** Las obligaciones fiscales calculadas íntegramente del lado de Stripe no fluirán de forma nativa al algoritmo interno de liquidación de deudas de BandMath.

**Nuestro Consejo:** Elige un solo sistema. Si necesitas rastrear la obligación fiscal de las ventas en efectivo o quieres que todo quede conectado limpiamente con la liquidación interna de deudas de tu banda, usa el **Banco de IVA (`VAT Bank`)** (configurando tu tipo en Band Settings). Si prefieres que Stripe gestione el cumplimiento complejo en múltiples regiones y no te preocupan los impuestos en efectivo, puedes usar **Stripe Tax**, pero debes dejar tu tipo impositivo en BandMath al **0%** para evitar contabilizarlo dos veces.

:::tip De Gira por Varios Países y Liquidando con Salas
¿Te preguntas cómo funciona el IVA de entradas frente al IVA de merch en la UE, cómo afecta el impuesto estatal sobre las ventas de EE. UU. a los precios redondos del merch o cómo BandMath descuenta el impuesto antes de calcular el porcentaje de merch de la sala? Lee nuestra guía detallada sobre [Impuestos en Giras de Música en Vivo, IVA de Entradas y Liquidaciones Nocturnas](/docs/Touring_Playbooks/vat-on-concert-tickets-and-merch-europe).
:::
