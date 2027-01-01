# Usuarios Eliminados (`Deleted Users`)

Bajo normativas de privacidad como el RGPD (GDPR) y la CCPA, los usuarios tienen derecho a eliminar sus cuentas y datos personales. Sin embargo, en un libro contable de partida doble como BandMath, borrar físicamente el registro de un miembro rompería cada recibo y reparto histórico en el que participó, descuadrando la contabilidad de la banda.

BandMath resuelve esto de forma limpia mediante la **Anonimización de Perfil** combinada con la **Protección de Único Administrador**.

## 1. Resolver la Titularidad de la Banda Antes de Borrar (`RESOLVE BAND OWNERSHIP`)

Desde **`Menu (≡)` → `Settings` → `USER SETTINGS` → `Delete Account`**, BandMath comprueba si actualmente eres el **único Admin** de algún espacio de banda activo que todavía tenga otros miembros:

![Protección Resolve Band Ownership](./assets/delete-account-guard.png)

* Si eres el único Admin en una banda compartida, BandMath pausa el borrado con **`RESOLVE BAND OWNERSHIP`** y te pide primero **ascender a otro miembro a Admin** en `BAND SETTINGS` → `Current Roster` o **eliminar el espacio de la banda** (`Delete Band Forever`).

## 2. Anonimización del Perfil (`"Deleted User"`)

Una vez resuelta la titularidad de la banda y confirmado el borrado, BandMath elimina toda la Información Personal Identificable (PII):
* Tu nombre visible en los libros contables pasados pasa a ser **`"Deleted User"`**.
* Tu `user_id` de autenticación, correo electrónico y vínculo personal de inicio de sesión se eliminan permanentemente.
* Tu perfil de miembro queda marcado como inactivo (`Active = false`, `Merch cut = false`) para quedar excluido de todos los repartos y ventas futuras.

## 3. Preservar la Integridad Matemática

Como las filas históricas del libro conservan la referencia anonimizada, cada recibo de gasolina, liquidación de concierto y pago de giras anteriores permanece 100% cuadrado para tus compañeros restantes.

:::note Salir de Una Banda vs. Eliminar Toda tu Cuenta
Si simplemente te marchas de una banda (o terminas una gira como músico de sesión contratado) y quieres conservar tu inicio de sesión de BandMath y tus otras bandas intactas, pulsa **`Leave This Band`** al final de `BAND SETTINGS` en lugar de eliminar tu cuenta. Consulta [Administradores vs. Miembros](/es/docs/Team_Management/Admins_vs_Members).
:::
