// Clips for the Ajustes pages of the Comunicación, Captación, Datos y seguridad
// and Desarrolladores tabs (writer D): Mensajes (with its side panels and the
// team alerts), Chat en tu web, Respuestas guardadas, Leads, Recuperaciones,
// Reseñas, Importar, Registro de actividad, Privacidad, API y tokens and
// Webhooks. See ../README.md.
//
// The communication and acquisition clips run in the shared demo practice and
// need `node scripts/record/seed.mjs communications` first; nothing reaches
// Meta (stubMeta answers those requests). The data and developer clips run in
// the setup practice (`node scripts/record/seed.mjs setup`). Every clip puts
// back in prepare() what it changes, so each can be re-recorded on its own.
import { writeFile } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { demo, must, stubMeta, settled } from './communications/shared.mjs'
import { adminClient, setupContext, PEOPLE } from '../seed/setup.mjs'

const here = dirname(fileURLToPath(import.meta.url))
const admin = adminClient()

/** Two-factor is never left compulsory: every owner clip would land on the code screen. */
async function twoFactorOptional() {
  const { accountId } = await setupContext(admin)
  must(await admin.from('accounts').update({ require_two_factor: false }).eq('id', accountId).select('id'), 'optional 2fa')
}

/** The Mensajes page, loaded with WhatsApp "connected" and its templates answered. */
async function openMessages(h, query = '') {
  await stubMeta(h)
  await h.page.goto(new URL(`/settings/messages${query}`, h.page.url()).toString(), { waitUntil: 'networkidle' })
  await h.page.locator('[data-cy="whatsapp-default-row"]').first().waitFor({ timeout: 20000 })
  await settled(h)
  await h.page.locator('[data-cy="whatsapp-defaults-count"]').waitFor({ timeout: 20000 }).catch(() => {})
}
const messageRow = (h, key) => h.page.locator(`[data-cy="whatsapp-default-row"][data-default-key="${key}"]`)

export default [
  // --- Comunicación ------------------------------------------------------------
  {
    id: 'comms--reminder-settings',
    path: '/settings/messages',
    ready: '[data-cy="whatsapp-defaults"]',
    async prepare(h) {
      const { admin: a, accountId } = await demo()
      must(await a.from('accounts').update({ appointment_reminder_days_before: 1, appointment_reminder_enabled: true, appointment_reminder_channels: ['whatsapp'], email_reminder_subject: null, email_reminder_body: null }).eq('id', accountId).select('id'), 'reset reminder')
      await openMessages(h)
    },
    async run(h) {
      await h.pause(700)
      await h.click(messageRow(h, 'reminder'), { after: 900 })
      const panel = h.page.locator('[data-cy="message-panel"]')
      await panel.waitFor({ timeout: 15000 })
      await h.select(panel.locator('[data-cy="reminder-days"]'), { label: '2 días antes' })
      await h.pause(500)
      await h.click(panel.locator('[data-cy="channel-email"]'), { after: 700 })
      await h.type(panel.locator('[data-cy="email-subject"]'), 'Recordatorio de tu cita', { delay: 35 })
      const body = panel.locator('[contenteditable="true"]').first()
      await h.type(body, 'Hola ', { delay: 35, after: 200 })
      const picker = h.page.getByRole('dialog', { name: 'Insertar un campo' })
      await h.click(panel.locator('[data-test="email-body-fields"]'), { after: 500 })
      await h.click(picker.getByRole('option', { name: 'Nombre', exact: true }), { after: 400 })
      await h.type(body, ', te esperamos el ', { delay: 35, after: 200 })
      await h.click(panel.locator('[data-test="email-body-fields"]'), { after: 500 })
      await h.click(picker.getByRole('option', { name: 'Fecha de la cita', exact: true }), { after: 1600 })
      await panel.locator('[data-cy="email-preview"]').scrollIntoViewIfNeeded()
      await h.pause(1200)
      await h.moveAway()
    },
    hold: 2200,
  },

  {
    id: 'settings--team-alerts',
    path: '/settings/messages',
    ready: '[data-cy="whatsapp-defaults"]',
    async prepare(h) {
      const { admin: a, accountId } = await demo()
      must(await a.from('accounts').update({ online_booking_notify_email: null, online_booking_notify_whatsapp: null, new_lead_notify_email: null, new_lead_notify_whatsapp: null }).eq('id', accountId).select('id'), 'reset alerts')
      await openMessages(h)
      await messageRow(h, 'staff_booking').scrollIntoViewIfNeeded()
    },
    async run(h) {
      await h.pause(700)
      await h.click(messageRow(h, 'staff_booking'), { after: 900 })
      const panel = h.page.locator('[data-cy="message-panel"]')
      await panel.waitFor({ timeout: 15000 })
      await h.type(panel.locator('[data-cy="booking-notify-email"]'), 'recepcion@clinica-demo.test', { delay: 35 })
      await h.press('Tab', 900)
      await h.type(panel.locator('[data-cy="booking-notify-whatsapp"]'), '600123456', { delay: 45 })
      await h.press('Tab', 1500)
      await h.moveAway()
    },
    hold: 2400,
  },

  {
    id: 'comms--whatsapp-templates',
    path: '/settings/messages',
    ready: '[data-cy="whatsapp-defaults"]',
    async prepare(h) {
      const { admin: a, accountId } = await demo()
      must(await a.from('accounts').update({ whatsapp_recall_template_name: null, whatsapp_recall_template_language: 'es' }).eq('id', accountId).select('id'), 'reset template')
      await openMessages(h)
    },
    async run(h) {
      await h.pause(700)
      await h.click(messageRow(h, 'recall'), { after: 900 })
      const panel = h.page.locator('[data-cy="message-panel"]')
      await panel.waitFor({ timeout: 15000 })
      await h.pause(900)
      await h.click(panel.locator('[data-cy="whatsapp-use-other"]'), { after: 700 })
      await h.select(panel.locator('[data-cy="whatsapp-template-select"]'), { value: 'revision_paciente|es' })
      await h.pause(1200)
      await panel.locator('[data-cy="whatsapp-preview"]').scrollIntoViewIfNeeded()
      await h.pause(1400)
      await h.moveAway()
    },
    hold: 2200,
  },

  {
    id: 'comms--own-templates',
    path: '/settings/messages',
    ready: '[data-cy="whatsapp-defaults"]',
    async prepare(h) {
      await openMessages(h)
      await h.page.locator('[data-cy="own-templates-search"]').scrollIntoViewIfNeeded()
      await h.page.evaluate(() => document.querySelector('[data-cy="own-templates-search"]')?.scrollIntoView({ block: 'start' }))
    },
    async run(h) {
      await h.pause(900)
      await h.type(h.page.locator('[data-cy="own-templates-search"]'), 'recordatorio', { delay: 70, after: 1400 })
      await h.page.locator('[data-cy="own-templates-search"]').fill('')
      await h.pause(500)
      await h.click(h.page.getByRole('tab', { name: /^Sin usar/ }), { after: 1600 })
      await h.click(h.page.getByRole('tab', { name: /^Todas/ }), { after: 1200 })
      await h.moveAway()
    },
    hold: 1800,
  },

  {
    id: 'comms--saved-reply-create',
    path: '/settings/saved-replies',
    ready: '[data-cy="reply-new"]',
    async prepare(h) {
      const { admin: a, accountId } = await demo()
      await a.from('saved_replies').delete().eq('account_id', accountId).or('title.like.Respuesta sin título%,title.eq.Reservar online')
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="reply-new"]').waitFor({ timeout: 20000 })
      await settled(h)
    },
    async run(h) {
      await h.pause(600)
      await h.click(h.page.locator('[data-cy="reply-new"]'), { after: 900 })
      const title = h.page.locator('[data-cy="reply-title"]')
      // Replaces the selected placeholder name as it is typed: emptying it first would be saved as "untitled" mid-typing.
      await h.click(title, { after: 200 })
      await h.press('ControlOrMeta+a', 200)
      await title.pressSequentially('Reservar online', { delay: 45 })
      await h.pause(400)
      await h.type(h.page.locator('[data-cy="reply-body"]'), 'Puedes reservar tu cita online cuando quieras desde el enlace de nuestra web. ¡Te esperamos!', { delay: 25 })
      await h.page.locator('[data-cy="settings-saved"][data-state="saved"]').waitFor({ timeout: 10000 })
      await h.pause(1600)
      await h.moveAway()
    },
    hold: 2200,
  },

  {
    id: 'comms--web-chat',
    path: '/settings/webchat',
    ready: '[data-cy="webchat-enabled"]',
    async prepare(h) {
      const { admin: a, accountId } = await demo()
      must(await a.from('accounts').update({ webchat_enabled: false, webchat_greeting: null }).eq('id', accountId).select('id'), 'reset chat')
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="webchat-greeting"]').waitFor({ timeout: 20000 })
      await settled(h)
    },
    async run(h) {
      await h.pause(700)
      await h.click(h.page.locator('[data-cy="webchat-enabled"]'), { after: 1000 })
      const greeting = h.page.locator('[data-cy="webchat-greeting"]')
      await greeting.fill('')
      await h.type(greeting, '¡Hola! ¿En qué te podemos ayudar?', { delay: 35 })
      await h.press('Tab', 900)
      await h.click(h.page.locator('[data-cy="webchat-copy"]'), { after: 1500 })
      await h.moveAway()
    },
    hold: 2200,
  },

  // --- Captación ---------------------------------------------------------------
  {
    id: 'growth--lead-settings',
    path: '/settings/leads',
    ready: '[data-cy="lead-stages"]',
    async prepare(h) {
      const { admin: a, accountId } = await demo()
      must(await a.from('accounts').update({ lead_convert_after_visits: null, lead_convert_appointment_type_id: null, lead_default_value_cents: null, new_lead_notify_email: null, new_lead_notify_whatsapp: null }).eq('id', accountId).select('id'), 'reset lead settings')
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="lead-stages"]').waitFor({ timeout: 20000 })
      await settled(h)
      await h.page.evaluate(() => document.querySelector('[data-cy="lead-stages"]')?.scrollIntoView({ block: 'start' }))
    },
    async run(h) {
      await h.pause(800)
      await h.click(h.page.locator('[data-test="auto-convert-toggle"]'), { after: 900 })
      const after = h.page.locator('[data-test="convert-after"]')
      await after.fill('')
      await h.type(after, '2', { after: 400 })
      await h.press('Tab', 900)
      const value = h.page.locator('[data-test="default-lead-value"]')
      await h.type(value, '60', { after: 300 })
      await h.press('Tab', 1200)
      await h.click(h.page.locator('[data-cy="leads-team-alerts-link"]'), { after: 1200 })
      await h.page.locator('[data-cy="message-panel"]').waitFor({ timeout: 15000 })
      await h.pause(1200)
      await h.moveAway()
    },
    hold: 2000,
  },

  {
    id: 'settings--recalls',
    path: '/settings/recalls',
    ready: '[data-cy="care-stop-settings"][data-ready="true"]',
    async prepare(h) {
      const { admin: a, accountId } = await demo()
      await a.from('care_stop_reasons').delete().eq('account_id', accountId).eq('name', 'Embarazo')
      must(await a.from('accounts').update({ recall_assignee_default: 'practitioner', recall_assignee_member_id: null }).eq('id', accountId).select('id'), 'reset assignee')
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="care-stop-settings"][data-ready="true"]').waitFor({ timeout: 20000 })
      await settled(h)
    },
    async run(h) {
      await h.pause(800)
      await h.select(h.page.locator('[data-cy="recall-assignee-default"]'), { label: 'Una persona' })
      await h.pause(600)
      await h.select(h.page.locator('[data-cy="recall-assignee-member"]'), { index: 1 })
      await h.pause(700)
      await h.click(h.page.locator('[data-cy="stop-reason-add"]'), { after: 600 })
      await h.type(h.page.locator('[data-cy="stop-reason-new-name"]'), 'Embarazo', { delay: 60 })
      await h.press('Enter', 1500)
      await h.moveAway()
    },
    hold: 2200,
  },

  {
    id: 'settings--reviews',
    path: '/settings/reviews',
    ready: '[data-cy="reviews-settings"][data-ready="true"]',
    async prepare(h) {
      const { admin: a, accountId } = await demo()
      must(await a.from('accounts').update({ google_review_url: null }).eq('id', accountId).select('id'), 'reset review url')
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="review-url"]').waitFor({ timeout: 20000 })
      await settled(h)
    },
    async run(h) {
      await h.pause(800)
      await h.type(h.page.locator('[data-cy="review-url"]'), 'https://g.page/r/clinica-demo/review', { delay: 30 })
      await h.page.locator('[data-cy="review-url"]').blur()
      await h.pause(1400)
      await h.hover(h.page.locator('[data-cy="review-place-review_request"]'))
      await h.pause(1200)
      await h.moveAway()
    },
    hold: 2200,
  },

  // --- Datos y seguridad --------------------------------------------------------
  {
    id: 'settings--import-csv',
    path: '/settings/import',
    as: 'setupOwner',
    ready: '[data-cy="import-source"]',
    async prepare(h) {
      await twoFactorOptional()
      const { accountId } = await setupContext(admin)
      const rows = [
        ['Nombre', 'Apellidos', 'Teléfono', 'Email', 'Fecha nacimiento'],
        ['Andrea', 'Sanz Mora', '600400101', 'andrea.sanz@example.com', '1988-04-12'],
        ['Bruno', 'Catalá Ríos', '600400102', 'bruno.catala@example.com', '1975-09-30'],
        ['Celia', 'Ferrando Gil', '600400103', 'celia.ferrando@example.com', '1992-01-05'],
        ['Daniel', 'Monzó Vera', '600400104', 'daniel.monzo@example.com', '1969-11-21'],
        ['Elisa', 'Pons Arnau', '600400105', 'elisa.pons@example.com', '2001-06-17'],
        ['Fermín', 'Gimeno Sala', '600400106', 'fermin.gimeno@example.com', '1983-02-08'],
      ]
      for (const [first, last] of rows.slice(1)) await admin.from('patients').delete().eq('account_id', accountId).eq('first_name', first).eq('last_name', last)
      h.csv = join(here, '..', '.frames', 'pacientes-demo.csv')
      await writeFile(h.csv, rows.map((r) => r.join(',')).join('\n') + '\n')
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="import-source"]').waitFor({ timeout: 20000 })
      await settled(h)
    },
    async run(h) {
      await h.select(h.page.locator('[data-cy="import-source"]'), { label: 'Otro sistema' })
      await h.pause(800)
      await h.click(h.page.locator('[data-cy="import-next-open"]'), { after: 900 })
      const panel = h.page.locator('[data-cy="import-panel"]')
      await panel.waitFor({ timeout: 15000 })
      const chooser = h.page.waitForEvent('filechooser')
      await h.click(panel.getByText('busca un archivo').first())
      await (await chooser).setFiles(h.csv)
      await panel.getByText('Campo de QuiroFlow').first().waitFor({ timeout: 20000 })
      await h.pause(1500)
      await h.click(panel.getByRole('button', { name: 'Continuar' }))
      await panel.getByText('Filas totales').first().waitFor({ timeout: 20000 })
      await h.pause(1200)
      await h.click(panel.getByRole('button', { name: /^Importar \d+, actualizar \d+/ }))
      await panel.getByRole('button', { name: 'Importar otro archivo' }).waitFor({ timeout: 30000 })
      await h.pause(1800)
      await h.moveAway()
    },
    hold: 2200,
  },

  {
    id: 'security--activity-log',
    path: '/settings/activity',
    as: 'setupOwner',
    ready: '[data-cy="activity-log"][data-ready="true"]',
    async prepare(h) {
      await twoFactorOptional()
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="activity-log"][data-ready="true"]').waitFor({ timeout: 20000 })
    },
    async run(h) {
      await h.select(h.page.locator('[data-cy="activity-area"]'), { label: 'Citas' })
      await h.select(h.page.locator('[data-cy="activity-member"]'), { label: PEOPLE.lucia.name })
      await h.pause(900)
      await h.click(h.page.locator('[data-cy="activity-change-toggle"]').first(), { after: 1800 })
      await h.click(h.page.locator('[data-cy="activity-change-detail"] button[aria-label="Cerrar"]').first().or(h.page.getByRole('button', { name: 'Cerrar' }).first()), { after: 700 })
      await h.click(h.page.locator('[data-cy="activity-tab-access"]'), { after: 1500 })
      await h.click(h.page.locator('[data-cy="activity-tab-signins"]'), { after: 1400 })
      await h.moveAway()
    },
    hold: 1800,
  },

  {
    id: 'security--retention',
    path: '/settings/privacy',
    as: 'setupOwner',
    ready: '[data-cy="privacy"][data-ready="true"]',
    async prepare(h) {
      await twoFactorOptional()
      const { accountId } = await setupContext(admin)
      must(await admin.from('accounts').update({ clinical_retention_years: 6 }).eq('id', accountId).select('id'), 'years')
      must(await admin.from('patients').update({ retention_kept_until: null, retention_kept_reason: null }).eq('account_id', accountId).select('id'), 'kept')
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="privacy"][data-ready="true"]').waitFor({ timeout: 20000 })
      await settled(h)
    },
    async run(h) {
      const years = h.page.locator('[data-cy="retention-years"]')
      await years.fill('')
      await h.type(years, '5')
      await h.press('Tab', 900)
      await h.page.getByText(/Historias fuera de plazo/).first().waitFor({ timeout: 20000 })
      await h.pause(700)
      await h.click(h.page.locator('[data-cy="retention-select"]').nth(1))
      await h.click(h.page.locator('[data-cy="retention-keep"]'))
      const form = h.page.locator('[data-cy="retention-keep-form"]')
      await form.waitFor()
      await h.type(h.page.locator('[data-cy="retention-keep-reason"]'), 'Tratamiento previsible')
      await h.click(h.page.locator('[data-cy="retention-keep-save"]'))
      await h.page.locator('[data-cy="retention-kept-row"]').first().waitFor({ timeout: 20000 })
      await h.pause(1200)
      await h.moveAway()
    },
    hold: 2000,
  },

  // --- Desarrolladores ----------------------------------------------------------
  {
    id: 'settings--api-token',
    path: '/settings/developers',
    as: 'setupOwner',
    ready: 'text=Nuevo token',
    async prepare(h) {
      await twoFactorOptional()
      const { accountId } = await setupContext(admin)
      await admin.from('api_tokens').delete().eq('account_id', accountId).eq('name', 'Widget de reservas')
      await h.page.reload({ waitUntil: 'networkidle' })
      await settled(h)
    },
    async run(h) {
      await h.click(h.page.getByRole('button', { name: 'Nuevo token' }).first(), { after: 900 })
      await h.type(h.page.getByLabel('Nombre', { exact: true }), 'Widget de reservas')
      await h.select(h.page.getByLabel('Caduca'), { label: 'En 90 días' })
      await h.click(h.page.getByText('Leer clínicas, profesionales, tipos de cita y servicios'))
      await h.click(h.page.getByText('Leer citas y disponibilidad'))
      await h.click(h.page.getByText('Reservar, reprogramar y cancelar citas'))
      await h.click(h.page.getByRole('button', { name: 'Crear token' }))
      await h.page.getByText('Copia el token ahora; no se vuelve a mostrar.').first().waitFor({ timeout: 20000 })
      await h.pause(800)
      await h.moveAway()
    },
    hold: 2400,
  },

  {
    id: 'settings--webhook',
    path: '/settings/webhooks',
    as: 'setupOwner',
    ready: '[data-cy="webhook-new"]',
    async prepare(h) {
      await twoFactorOptional()
      const { accountId } = await setupContext(admin)
      await admin.from('webhooks').delete().eq('account_id', accountId)
      await h.page.reload({ waitUntil: 'networkidle' })
      await settled(h)
    },
    async run(h) {
      await h.click(h.page.locator('[data-cy="webhook-new"]'), { after: 900 })
      await h.type(h.page.locator('[data-cy="webhook-url"]'), 'https://hooks.example.com/quiroflow')
      await h.click(h.page.getByRole('checkbox', { name: 'Creada' }).first())
      await h.click(h.page.locator('[data-cy="webhook-save"]'))
      const row = h.page.locator('[data-cy="webhook-open"]').first()
      await row.waitFor({ timeout: 20000 })
      await h.pause(1200)
      await h.click(row, { after: 900 })
      await h.page.getByText('Secreto de firma').first().waitFor({ timeout: 20000 })
      await h.pause(800)
      await h.click(h.page.locator('[data-cy="webhook-secret-reveal"]'), { after: 1200 })
      await h.moveAway()
    },
    hold: 2000,
  },
]
