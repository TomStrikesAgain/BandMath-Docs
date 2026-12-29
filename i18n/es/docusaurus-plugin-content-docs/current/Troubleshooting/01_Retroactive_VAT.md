# La Corrección Retroactiva de IVA

**El Escenario:**
Una banda registra las transacciones de merch de toda una noche usando el sistema de Punto de Venta (POS). Al final de la noche, se dan cuenta de que el tipo impositivo de su banda estaba mal configurado. Como resultado, el `VAT Bank` ha recaudado demasiado o demasiado poco del fondo de beneficios a lo largo de docenas de transacciones.

**La Pesadilla:**
En una hoja de cálculo tradicional, la banda tendría que editar manualmente cada línea individual y recalcular el reparto para cada miembro de la banda.

**La Solución BandMath ("El Gran Ajuste"):**
Las bandas no necesitan eliminar ni una sola transacción ni tocar su inventario de merch. Gracias al algoritmo de enrutamiento por partida doble, pueden arreglar toda la noche en segundos con una única transacción manual.

Primero, calcula la discrepancia total (por ejemplo: "Recaudamos $100 de impuestos, pero deberían haber sido $150. Nos faltan $50").

### Escenario A: El IVA fue demasiado BAJO (Faltan $50)
Si a la banda le faltan $50 de impuestos, significa que los miembros de la banda se embolsaron por accidente $50 de beneficio que corresponden legítimamente al gobierno.
1. Ve al libro mayor y pulsa **Add Transaction**.
2. Crea un **Gasto (`Expense`)** manual de **$50** y titúlalo "VAT Correction".
3. Establece el campo "Paid By" en **VAT Bank**.

*Resultado:* El algoritmo registra al instante que el VAT Bank cubrió un gasto de $50 para el grupo. Deduce automáticamente la parte correspondiente de los saldos de cada miembro activo y dirige ese dinero directamente al saldo del VAT Bank.

### Escenario B: El IVA fue demasiado ALTO (Se cobraron $50 de más)
Si el VAT Bank capturó por accidente $50 de más, significa que el VAT Bank está reteniendo $50 del beneficio legítimo de la banda.
1. Ve al libro mayor y pulsa **Add Transaction**.
2. Crea un **Ingreso (`Income`)** manual de **$50** y titúlalo "VAT Refund".
3. Establece el campo "Collected By" en **VAT Bank**.

*Resultado:* El algoritmo detecta que el VAT Bank acaba de recaudar $50 de ingresos de la banda. Obliga al instante al VAT Bank a entregar ese dinero y lo distribuye equitativamente de vuelta a los saldos de los miembros de la banda.
