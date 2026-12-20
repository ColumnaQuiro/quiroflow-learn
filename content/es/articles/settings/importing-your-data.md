---
title: Importar tus datos
description: Trae a QuiroFlow tus pacientes, citas, cobros, bonos, notas y archivos desde PracticeHub, Quirocitas, QuiroHiro o Mindbody, o tus pacientes desde un archivo CSV de cualquier otro programa.
collection: settings
order: 8
---

Si tu clínica viene de otro programa, no hace falta empezar de cero. En **Ajustes › Datos y seguridad › Importar** eliges el sistema del que vienes y QuiroFlow te muestra sus pasos como filas: **Pacientes**, **Citas**, **Bonos**... Cada paso enseña primero una vista previa de lo que va a escribir: no se escribe nada hasta que lo confirmas.

Necesitas el permiso **Datos**.

## Cómo funciona la página

1. En **Importar desde**, elige el sistema: **PracticeHub**, **Quirocitas**, **QuiroHiro**, **Mindbody** u **Otro sistema** (un archivo con tus pacientes).
2. Si el sistema pide una conexión (una **Clave API** o un **Acceso web**), aparece como una fila de **Conexión** con un botón **Conectar**. Pulsa, rellena los datos en el panel de la derecha y la fila pasa a **Conectada**. Su menú **⋯** tiene **Cambiar la clave** (o **Cambiar el acceso**) y **Desconectar**; desconectar no cambia nada de lo ya importado.
3. Arriba ves el avance: «2 de 16 pasos hechos» y la **Última sincronización**.
4. **Siguiente** te propone el paso que toca. **Ver qué se importa** abre ese paso en un panel a la derecha, con su vista previa.
5. Los pasos hechos aparecen en **Hecho**, con lo que hay en el sistema anterior frente a lo que hay en QuiroFlow, y una nota si no cuadra («12 sin importar»). Los que quedan, en **Falta**, cada uno con su botón **Importar**.

Pulsa el nombre de un paso hecho, o el icono de abrir de su fila, para volver a verlo o importarlo otra vez. Si hace falta, el botón de arriba, **Sincronizar todo** (PracticeHub) o **Importar todo**, lo hace de una vez.

> **Ten en cuenta:** puedes repetir cualquier paso sin miedo: los registros se reconocen por su referencia del sistema anterior (y los pacientes, si no, por el correo), y no se duplican.

## Importar pacientes desde un CSV

::help-video{clip="settings--import-csv" caption="Importar pacientes desde un archivo CSV"}
::

Sirve para cualquier programa que pueda exportar sus pacientes a un archivo CSV o Excel (.xlsx).

1. Exporta tus pacientes desde tu programa actual.
2. En **Ajustes › Datos y seguridad › Importar**, en **Importar desde**, elige **Otro sistema**.
3. Pulsa **Ver qué se importa** en el paso **Pacientes**. En el panel, arrastra el archivo a la zona de carga o pulsa **busca un archivo**. QuiroFlow te dice cuántas filas ha detectado.
4. Relaciona cada **Campo de QuiroFlow** con la **Columna en tu archivo**. QuiroFlow propone las que reconoce; corrige las que falten. Como mínimo hace falta el **Nombre**.
5. Si quieres, elige en **Importar a la clínica** la sede a la que pertenecen, o una lista a la que añadir a todos; y marca el **Consentimiento de publicidad** solo si esas personas aceptaron recibir publicidad de la clínica. Pulsa **Continuar**.
6. Revisa el resumen: **Filas totales**, **Se importarán**, **Se actualizarán** y las que no tienen cambios o nombre, con una muestra de los cambios en pacientes que ya existían.
7. Pulsa **Importar N, actualizar N** (el botón dice cuántos se importan y cuántos se actualizan). Al terminar, un aviso te dice cuántos pacientes nuevos se importaron y cuántos se actualizaron, y el panel te ofrece **Ver pacientes** o **Importar otro archivo**.

> **Ten en cuenta:** si tu archivo tiene un identificador propio de cada paciente, relaciónalo con **ID de registro** (opcional: permite reimportar sin duplicar). Así puedes volver a importar el mismo archivo más adelante y QuiroFlow actualiza a los pacientes en lugar de duplicarlos. Sin ese identificador, los reconoce por el correo.

## Importar desde PracticeHub

Para las clínicas que vienen de PracticeHub, QuiroFlow se conecta a su API y trae mucho más que los pacientes.

### 1. Conectar

1. Elige **PracticeHub** en **Importar desde**. Verás dos conexiones:
   - **Clave API**: la usan casi todos los pasos y **Sincronizar todo**. Se guarda una vez. En PracticeHub, la creas en **Developers → API Keys**.
   - **Acceso web**: tu usuario y contraseña de PracticeHub. Solo lo necesitan **Originales de facturas** y **Formularios firmados**, porque la API de PracticeHub no los da.
2. Pulsa **Conectar** en la fila de la clave, rellena los datos y guarda. Si tu clínica ya está en PracticeHub 2.0, añade también la clave que empieza por phk_.

### 2. Los pasos

- **Pacientes** (va primero: todo lo demás se empareja con su paciente), **Tipos de cita** y **Citas**.
- **Bonos** y **Libro mayor** (las facturas y pagos tal como los tiene PracticeHub), **Originales de facturas**, **Productos** y **Domiciliaciones**. Primero los pagos, para que cada bono sepa lo que queda pendiente.
- **Notas de tratamiento**, **Planes de cuidados**, **Registros de pacientes**, **Notas adhesivas**, **Respuestas de formularios** (crea también una plantilla de documento por formulario), **Formularios firmados**, **Ejercicios** y **Archivos** (escaneos, fotos y PDF).
- En el menú **⋯** de arriba: **Comprobar la migración** (qué llegó y qué no) y **Planes 2.0 de PracticeHub (solo lectura)**.

En cada paso, abre el panel, revisa la vista previa y confirma con el botón de importar.

> **Ten en cuenta:** si sigues usando PracticeHub unos días mientras empiezas con QuiroFlow, vuelve a pasar los pasos para traer lo nuevo.

> **Ten en cuenta:** las citas importadas llevan el nombre del profesional de PracticeHub. Si ese nombre aún no es nadie de tu equipo, vincúlalo en **Ajustes › Clínica › Equipo**. Consulta [Invitar a tu equipo](/es/articles/team-roles/inviting-your-team).

## Quirocitas, QuiroHiro y Mindbody

Funcionan igual: eliges el sistema, lo conectas (en Quirocitas y Mindbody con un **Acceso web**; en QuiroHiro con una **Clave API** de solo lectura) y recorres sus pasos.

- **Quirocitas**: **Leer Quirocitas** hace primero una copia de cada ficha en el servidor (no escribe nada) y después **Pacientes**, **Citas**, **Historial clínico y llamadas**, **Archivos y fotos**, **Bonos** y **Pagos y facturas**. **Importar todo** los hace seguidos.
- **QuiroHiro**: **Pacientes**, **Citas**, **Fichas y notas** y, solo si la clínica cobra con QuiroHiro, **Pagos y bonos**.
- **Mindbody**: **Pacientes**, **Citas**, **Bonos** y **Pagos**.

En QuiroHiro y Mindbody, abrir un paso te dice que «llega con Importar todo»: no hay pasos sueltos, se trae todo en una sola ejecución.

## Archivos que llegaron sin su contenido

La página **Archivos** de Ajustes ya no existe. Con PracticeHub, el paso **Archivos** dice cuántos archivos llegaron sin contenido («124 sin contenido»; se ven en la ficha con su nombre y fecha, pero no se pueden abrir) y su fila tiene el botón **Traer N** para descargarlos, si PracticeHub aún los tiene.

Los PDF y las imágenes se comprimen solos, en segundo plano, cuando termina una importación: no hay que hacer nada.

## Probar antes de importar

Si todavía no has elegido sistema, **Probar antes de importar** te deja conocer QuiroFlow con pacientes inventados.

1. Pulsa **Cargar datos de ejemplo**. Se crean pacientes de prueba con sus citas, cobros y notas; llevan la marca «Ejemplo», nunca reciben mensajes y no generan facturas.
2. Cuando quieras, pulsa **Borrar datos de ejemplo** y confirma. Lo que hayas creado tú se queda como está.

Además, la primera vez que importes algo, QuiroFlow borra antes los datos de ejemplo («Antes se borrarán los datos de ejemplo»), para que nada de lo importado se empareje con ellos.
