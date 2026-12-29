# El Algoritmo Penny Catcher

Un software de contabilidad es tan bueno como su capacidad para cuadrar un libro mayor. Aunque la mayoría de las aplicaciones manejan bien la aritmética básica, suelen fallar cuando trabajan con repartos desiguales y fracciones de céntimo, lo que provoca libros mayores que siempre están descuadrados por $0.01 o $0.02.

BandMath resuelve esto utilizando nuestro algoritmo propio **Penny Catcher**.

## El Problema con los Porcentajes

Imagina que tu banda tiene 3 miembros con un reparto equitativo de beneficios del 33.33%.

Vendes un CD por $10.00.
* El Miembro A recibe $3.333333...
* El Miembro B recibe $3.333333...
* El Miembro C recibe $3.333333...

Como la moneda física no puede dividirse en tercios de céntimo, las fórmulas tradicionales de las hojas de cálculo redondean estas cifras hacia abajo a $3.33 para cada uno.

Sin embargo, $3.33 + $3.33 + $3.33 = $9.99.

¿Adónde fue a parar el $0.01 restante? En una hoja de cálculo estándar, ese céntimo se pierde por completo. A lo largo de una gira de 30 fechas con miles de transacciones, estos céntimos perdidos se acumulan como una bola de nieve, haciendo que el libro mayor digital se desvíe de la cantidad real de efectivo físico en la cuenta bancaria.

## Cómo Funciona el Penny Catcher

BandMath nunca descarta los restos. Cuando se produce un reparto desigual, el algoritmo Penny Catcher intercepta la fracción sobrante antes de que pueda perderse.

A continuación, asigna algorítmicamente ese céntimo suelto a un miembro de la banda para garantizar que la transacción cuadre a la perfección hasta el último céntimo.

1. **Transacción 1 ($10.00 repartidos entre 3):**
   * El Miembro A recibe: $3.34 (Penny Catcher asigna aquí el céntimo extra)
   * El Miembro B recibe: $3.33
   * El Miembro C recibe: $3.33
   * *Total: $10.00*

2. **Transacción 2 ($10.00 repartidos entre 3):**
   * El Miembro A recibe: $3.33
   * El Miembro B recibe: $3.34 (Penny Catcher asigna aquí el céntimo extra)
   * El Miembro C recibe: $3.33
   * *Total: $10.00*

Al actuar de forma rotatoria (*round-robin*), el algoritmo garantiza que el libro mayor siga siendo matemáticamente perfecto, al tiempo que asegura que la distribución de esos céntimos fraccionarios sea completamente justa y equilibrada entre los miembros de la banda a lo largo del tiempo.
