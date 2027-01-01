# Perfiles Sombra (`Shadow Profiles`)

La arquitectura de BandMath está diseñada en torno a un concepto único llamado **Perfiles Sombra (`Shadow Profiles`)**. Esta función existe porque entendemos la realidad de las bandas de gira: no todo el mundo quiere descargarse una aplicación de finanzas.

Ya sea un batería cabezota o un músico contratado temporalmente, sigues necesitando rastrear sus participaciones financieras y deudas con precisión.

## ¿Qué es un Perfil Sombra?

Cuando un Admin añade un nuevo miembro a la plantilla de la banda, BandMath crea un "Perfil Sombra" en la base de datos. Este perfil tiene un nombre y un rol, pero todavía no está vinculado a una cuenta de usuario real.

Como el Perfil Sombra existe en el libro mayor de tu banda, puedes empezar a asignarle transacciones de inmediato. Puedes registrar que el Perfil Sombra pagó la gasolina o que debe una parte de la factura del hotel. BandMath calculará sus saldos y liquidaciones a la perfección, exactamente igual que lo haría para un usuario activo.

## Perfiles Activos vs. Perfiles Sombra

* **Perfiles Activos (`Active Profiles`):** Son miembros que han descargado la aplicación BandMath, han creado una cuenta y se han unido a la banda mediante un código de invitación. Pueden iniciar sesión y ver sus propios saldos en su teléfono.
* **Perfiles Sombra (`Shadow Profiles`):** Son marcadores de posición en tu libro mayor. El Admin lleva el seguimiento de sus finanzas en su nombre.

## Pasar a un Perfil Activo

Si un miembro con un Perfil Sombra decide que *sí* quiere descargarse la aplicación, puede reclamar su perfil fácilmente y acceder al instante a todo su historial de datos. Consulta [Reclamar un Perfil (`Claiming a Profile`)](/es/docs/Team_Management/Claiming_a_Profile) para ver instrucciones sobre cómo funciona este proceso.
