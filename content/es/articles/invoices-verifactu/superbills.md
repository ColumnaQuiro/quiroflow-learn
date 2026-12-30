---
title: Superbills (clínicas de Estados Unidos)
description: "Para clínicas de EE. UU.: qué datos configurar en Ajustes para que cada visita pueda darse como superbill y el paciente reclame a su seguro."
collection: invoices-verifactu
order: 5
---

> **Solo para clínicas en Estados Unidos.** La página **Superbills** únicamente aparece en las cuentas de clínicas de EE. UU. Si tu clínica está en España no la verás, y en su lugar tienes **Facturación** y **VeriFactu** ([Ajustes de facturación](/es/articles/settings/billing-configuration) y [Configurar VeriFactu](/es/articles/invoices-verifactu/setting-up-verifactu)).

Un **superbill** es el extracto detallado que el paciente envía a su seguro para que le reembolse. Cada visita sale con su código CPT, los códigos de diagnóstico y el NPI del profesional. En una clínica de EE. UU., el grupo de Ajustes se llama **Cobros y superbills** y contiene **Pagos**, **Recibos**, **Superbills** y **Terceros** (no hay **Facturación** ni **VeriFactu**).

Necesitas los permisos **Entrar en Ajustes** y **Facturación** (en el apartado de Ajustes del rol). En **Ajustes › Cobros y superbills › Superbills** todo **se guarda solo**: cada campo al salir de él.

## Qué se configura

::help-video{clip="settings--superbills" caption="Poner los títulos y el NPI de un profesional y los códigos de diagnóstico de adultos"}
::

- **Clínica**: por cada clínica, el **Nombre en el extracto**, el **Tax ID (EIN)**, el **NPI de grupo** (opcional: déjalo vacío si facturas con el NPI de cada profesional) y el **Lugar del servicio**, que es el código que usan los seguros para dónde se atiende: **11 · Consulta**, **02 · Teleconsulta**, **10 · Teleconsulta en casa** o **12 · Domicilio**. La dirección sale de la clínica: si falta, añádela en **Ajustes › Clínica › Clínicas**.
- **Profesionales**: el superbill indica el profesional que atendió al paciente. Para cada uno, sus **Títulos** y su **NPI (individual)**, de diez dígitos. Si no hay ninguno, marca a alguien como profesional en **Ajustes › Clínica › Equipo**.
- **Códigos por tipo de cita**: para cada tipo de cita, el **Código CPT** (cinco caracteres, como 98941), las **Unidades** y el **Precio**. Se imprimen en cada línea del superbill. Deja el código vacío en lo que el seguro no reembolsa: no aparece.
- **Códigos de diagnóstico (ICD-10)**: con los que empieza un superbill si el paciente no tiene los suyos, para **Adultos** y para **Niños (menores de 18)**. Se cambian en cada superbill y se guardan para el paciente.
- **Después de cada visita**: el interruptor **Adjuntar el superbill de la visita al correo del recibo** hace que salga con el recibo al cobrar la visita, a los pacientes que reciben sus recibos por correo (**Ajustes › Cobros y superbills › Recibos**).

> **Ten en cuenta:** esta página solo guarda los datos con los que se rellenan los superbills. No guarda ningún superbill ni sus importes.
