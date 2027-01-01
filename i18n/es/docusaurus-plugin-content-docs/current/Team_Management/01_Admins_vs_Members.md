# Administradores (`Admins`) vs. Miembros (`Members`)

BandMath utiliza un sistema de permisos basado en roles, sencillo pero estricto, dentro de **`BAND SETTINGS` → `Current Roster`** para mantener tu libro contable seguro y ordenado.

![Matriz de Current Roster en Band Settings](./assets/admin-member-roles.png)

## Controles de `Current Roster` (`Active`, `Merch cut`, `Admin`)

Desde **`Menu (≡)` → `Settings`** (`BAND SETTINGS`), los Administradores gestionan cada fila de miembro directamente en **`Current Roster`**:
* **`Active`:** Los miembros activos aparecen en las listas de reparto de gastos (`WHO OWES?`) y en los balances (`Standings`).
* **`Merch cut`:** Controla si un miembro participa en el reparto de ingresos de **Merch Store** y en los ajustes de descuadre de caja *(ideal para excluir personal técnico contratado o miembros que no participaron en una tirada de merch)*.
* **`Admin`:** Otorga permisos de administración. Mantén pulsado cualquier miembro para copiar su código de unión, o haz doble toque para renombrarlo.

## Administradores (`Admins`)

El usuario que crea el espacio de trabajo de la banda queda asignado automáticamente como primer **Admin**. Los Admins pueden:
* **Gestionar Plantilla y Roles:** Añadir miembros (`+ ADD`), ascender/degradar Admins, activar o desactivar **`Active`** y **`Merch cut`**, y copiar códigos de invitación.
* **Configurar Ajustes de Banda:** Editar el nombre de la banda, configurar **`DEFAULT TAX RATE (%)`**, conectar **Stripe Payouts**, exportar **`Ledger CSV`** / **`Fan Emails`** o ejecutar **`Delete Band Forever`**.
* **Gestionar Facturación:** Mejorar o pausar suscripciones en `account.itsbandmath.com`.
* **Gestionar Merch Warehouse:** Añadir stock, personalizar categorías y editar costes/precios.

## Miembros (`Members`)

Los Miembros estándar participan plenamente en la gira con protecciones seguras sobre los ajustes críticos:
* **Registrar y Editar Transacciones:** Añadir gastos, ingresos y transferencias en **Add Transaction (`+`)** y editar asientos en **Transaction Feed**.
* **Consultar `Standings` y `Settle Up`:** Ver balances en directo y registrar reembolsos entre compañeros.
* **Vender en Merch Store y Eventos:** Realizar cobros POS, unirse a conciertos y organizar setlists.

Los Miembros **no pueden** eliminar a otros miembros, modificar impuestos o ajustes de Stripe, gestionar planes de facturación ni eliminar la banda.

:::tip Se Admiten Múltiples Administradores
Una banda puede tener tantos Admins como queráis—nombrar al menos dos Admins garantiza que la banda nunca quede bloqueada si alguien cambia de teléfono o se ausenta.
:::

## Abandonar una Banda vs. Eliminar un Miembro

Las formaciones cambian, y BandMath permite que cualquiera dé un paso al lado limpiamente sin romper los saldos históricos:

![Aviso de Balance Pendiente al Abandonar Banda](./assets/leave-band-sheet.png)

* **Salir Voluntariamente (`Leave This Band`):** Cualquier miembro puede pulsar **`Leave This Band`** al final de Band Settings. Si tienes un saldo abierto (dinero que te deben o que debes), BandMath muestra un recordatorio de **Unsettled Balance Advisory** antes de confirmar—marcando tu perfil como inactivo mientras mantiene intacto el 100% de la contabilidad histórica.
* **Protección de Único Administrador:** Toda banda activa con miembros requiere al menos un Admin. Si eres el **único Admin**, BandMath bloquea la salida o el borrado de cuenta hasta que asciendas a otro miembro a Admin (o elimines la banda).
* **Salir de una Banda vs. Eliminar tu Cuenta:** Abandonar una banda te desconecta solo de ese espacio manteniendo intactos tu acceso y tus demás bandas. Para eliminación de cuenta RGPD/CCPA, consulta [Usuarios Eliminados (Deleted Users)](/es/docs/Team_Management/Deleted_Users).
