// Clips for the Settings pages «Para tus pacientes» (Reserva online, App de
// pacientes), «Ficha del paciente» (Tipos de paciente, Origen, Etiquetas,
// Campos) and «Contenido clínico» (Planes de cuidados, Plantillas de nota,
// Frases rápidas, Documentos, Informes clínicos, Lecturas). See ../README.md.
//
// Needs `SUPABASE_URL=http://127.0.0.1:54921 node scripts/record/seed.mjs settings-b`
// first. The booking and app clips run in the shared demo practice. The ones
// that change what «Añadir paciente» asks for, the origins, the patient types
// and the tags run in the setup practice (seed/setup.mjs), so that nothing
// they leave behind shows in anyone else's clip.
import { demo, must, settled } from './communications/shared.mjs'
import { adminClient, setupContext } from '../seed/setup.mjs'
import { resetTags } from '../seed/settings-b.mjs'

const sadmin = adminClient()

/** Reserva online, loaded and settled on a tab. */
async function bookingSettings(h, tab = 'general') {
  await h.page.reload({ waitUntil: 'networkidle' })
  await h.page.locator('[data-cy="booking-settings"][data-ready="true"]').waitFor({ timeout: 20000 })
  await h.page.locator('[data-cy="booking-status"]').waitFor({ timeout: 20000 })
  if (tab !== 'general') await h.page.locator(`[data-cy="booking-tab-${tab}"]`).click()
  await settled(h)
}
/** The booking page's look and the referral programme, as a first-time clinic has them. */
async function resetBookingLook() {
  const { admin, accountId } = await demo()
  must(
    await admin.from('accounts').update({
      patient_app_brand_color: null, patient_app_brand_logo_path: null, patient_app_brand_name: null,
      online_booking_primary_color: null, online_booking_secondary_color: null, online_booking_background_color: null,
      online_booking_hide_heading: false, online_booking_hide_logo: false, online_booking_hide_language_picker: false,
      online_booking_text_overrides: {},
    }).eq('id', accountId).select('id'),
    'reset look',
  )
}
async function setupPracticeId() {
  return (await setupContext(sadmin)).accountId
}
/** Two-factor is never left compulsory in the setup practice (it would put every owner clip on the code screen). */
async function twoFactorOptional() {
  const accountId = await setupPracticeId()
  await sadmin.from('accounts').update({ require_two_factor: false }).eq('id', accountId)
  return accountId
}
/** Opens a settings page of the setup practice again, so what the clip changed is read back. */
const reload = (h) => h.page.reload({ waitUntil: 'networkidle' })

const clips = [
  // Reserva online ---------------------------------------------------------------------
  {
    id: 'booking--copy-link-open',
    path: '/settings/online-booking',
    ready: '[data-cy="booking-status"]',
    async prepare(h) {
      await resetBookingLook()
      await bookingSettings(h)
      // The address a clinic shares is its own subdomain, which a local demo
      // cannot serve: show the production host and make «Abrir la página de
      // reservas» open the same page here, in this tab, so the clip can follow it.
      await h.page.evaluate(() => {
        const fix = () => {
          const url = document.querySelector('[data-cy="booking-url"]')
          if (url?.textContent?.includes('.localtest.me')) url.textContent = url.textContent.replace(/([a-z0-9-]+)\.localtest\.me(:\d+)?\//, '$1.quiroflow.com/')
          const a = document.querySelector('[data-cy="booking-open-page"]')
          if (a) { a.setAttribute('target', '_self'); a.setAttribute('href', '/book/clinica-demo') }
        }
        fix()
        setInterval(fix, 150)
      })
    },
    async run(h) {
      await h.pause(800)
      await h.click(h.page.locator('[data-cy="booking-copy-link"]'), { after: 1200 })
      await h.click(h.page.locator('[data-cy="booking-open-page"]'), { after: 600 })
      await h.page.getByText('Elija un profesional').waitFor({ timeout: 20000 })
      await settled(h)
      await h.moveAway()
    },
    hold: 4400,
  },

  {
    id: 'booking--book-as-patient',
    path: '/settings/online-booking',
    as: 'anon',
    ready: 'body',
    async prepare(h) {
      const { admin, accountId } = await demo()
      await admin.from('patients').delete().eq('account_id', accountId).eq('email', 'noa.bellver@example.com')
      await resetBookingLook()
      // A phone-sized window on the real public page: the clip is a patient's
      // view on a mobile, and the recording window is a desktop one. The
      // frame lives in a same-origin document so the screencast follows it.
      await h.page.goto(new URL('/embed.js', h.page.url()).toString())
      await h.page.evaluate(() => {
        document.documentElement.innerHTML = '<head><meta charset="utf-8"></head><body style="margin:0;height:100vh;background:#e9ebf0;display:flex;align-items:center;justify-content:center"><iframe src="/book/clinica-demo" style="width:390px;height:760px;border:10px solid #15171e;border-radius:34px;background:#fff"></iframe></body>'
      })
      await h.page.addStyleTag({ content: '#__help_cursor{display:none!important}' })
      await h.page.frameLocator('iframe').getByText('Elija un profesional').waitFor({ timeout: 30000 })
      await h.page.waitForTimeout(1500)
    },
    async run(h) {
      const f = h.page.frameLocator('iframe')
      await h.pause(800)
      await h.click(f.getByRole('radio', { name: /Primera visita/ }), { after: 700 })
      await h.click(f.getByRole('button', { name: /Cualquier profesional/ }), { after: 900 })
      await h.click(f.locator('button:not([disabled])').filter({ hasText: /^\d{1,2}$/ }).first(), { after: 800 })
      await h.click(f.locator('button:not([disabled])').filter({ hasText: /^\d{1,2}:\d{2}$/ }).first(), { after: 900 })
      await h.click(f.getByRole('button', { name: 'Continuar' }), { after: 900 })
      await h.type(f.getByPlaceholder('Su nombre'), 'Noa', { delay: 60 })
      await h.type(f.getByPlaceholder('Sus apellidos'), 'Bellver Sanz', { delay: 40 })
      await h.type(f.getByPlaceholder('Su dirección de correo'), 'noa.bellver@example.com', { delay: 30 })
      await h.type(f.getByPlaceholder('Su número de móvil'), '600000321', { delay: 50 })
      await h.click(f.getByRole('button', { name: 'Reservar cita' }), { after: 800 })
      await f.getByText('¡Cita reservada!').waitFor({ timeout: 20000 })
    },
    hold: 3200,
  },

  {
    id: 'booking--rules',
    path: '/settings/online-booking',
    ready: '[data-cy="booking-status"]',
    async prepare(h) {
      const { admin, accountId } = await demo()
      must(await admin.from('accounts').update({ online_booking_max_days_ahead: 90, online_booking_min_notice_hours: 0, online_booking_practitioner_order: 'default' }).eq('id', accountId).select('id'), 'reset rules')
      await bookingSettings(h)
      await h.page.getByText('Hasta cuándo').scrollIntoViewIfNeeded()
    },
    async run(h) {
      const num = h.page.locator('input[type="number"]')
      await h.pause(700)
      await num.nth(0).fill('')
      await h.type(num.nth(0), '60', { delay: 80 })
      await num.nth(1).fill('')
      await h.type(num.nth(1), '4', { delay: 80 })
      await h.click(h.page.getByText('A–Z', { exact: true }), { after: 1600 })
      await h.moveAway()
    },
    hold: 2400,
  },

  {
    id: 'booking--appearance',
    path: '/settings/online-booking',
    ready: '[data-cy="booking-status"]',
    async prepare(h) {
      await resetBookingLook()
      await bookingSettings(h, 'aspecto')
    },
    async run(h) {
      await h.pause(800)
      await h.click(h.page.locator('[data-cy="booking-brand-preset-0f766e"]'), { after: 1400 })
      await h.click(h.page.locator('[data-cy="booking-show-heading"]'), { after: 1600 })
      await h.moveAway()
    },
    hold: 2800,
  },

  {
    id: 'booking--page-texts',
    path: '/settings/online-booking',
    ready: '[data-cy="booking-status"]',
    async prepare(h) {
      await resetBookingLook()
      await bookingSettings(h, 'aspecto')
    },
    async run(h) {
      await h.pause(700)
      await h.click(h.page.locator('[data-cy="booking-texts-toggle"]'), { after: 900 })
      const heading = h.page.getByPlaceholder('Reservar una cita').first()
      await heading.scrollIntoViewIfNeeded()
      await h.type(heading, 'Reserva tu cita en Clínica Demo', { delay: 40 })
      await h.pause(1600)
      await h.moveAway()
    },
    hold: 2600,
  },

  {
    id: 'booking--discount-code',
    path: '/settings/online-booking',
    ready: '[data-cy="booking-status"]',
    async prepare(h) {
      const { admin, accountId } = await demo()
      await admin.from('online_booking_discount_codes').delete().eq('account_id', accountId).eq('code', 'AMIGOS5')
      await bookingSettings(h, 'descuentos')
    },
    async run(h) {
      const form = h.page.locator('form').filter({ has: h.page.getByRole('button', { name: 'Añadir', exact: true }) })
      await h.pause(900)
      await h.type(form.locator('input[type="text"]').first(), 'AMIGOS5', { delay: 80 })
      await h.type(form.locator('input[type="number"]').first(), '5', { delay: 80 })
      await h.pause(500)
      await h.click(form.getByRole('button', { name: 'Añadir', exact: true }), { after: 1400 })
      await h.moveAway()
      await h.pause(600)
    },
    hold: 2800,
  },

  {
    id: 'booking--referral-programme',
    path: '/settings/online-booking',
    ready: '[data-cy="booking-status"]',
    async prepare(h) {
      const { admin, accountId } = await demo()
      must(await admin.from('accounts').update({ referral_program_enabled: false, referral_reward_text: null }).eq('id', accountId).select('id'), 'reset referral')
      await bookingSettings(h, 'descuentos')
      await h.page.locator('[data-cy="settings-referrals-toggle"]').scrollIntoViewIfNeeded()
    },
    async run(h) {
      await h.pause(900)
      await h.click(h.page.locator('[data-cy="settings-referrals-toggle"]'), { after: 900 })
      await h.type(h.page.locator('[data-cy="settings-referrals-reward"]'), 'Una sesión gratis cuando tu amigo venga a su primera visita', { delay: 28 })
      await h.pause(1800)
      await h.moveAway()
    },
    hold: 2600,
  },

  {
    id: 'booking--link-builder',
    path: '/settings/online-booking',
    ready: '[data-cy="booking-status"]',
    async prepare(h) {
      await bookingSettings(h, 'avanzado')
      await h.page.getByText('Crear un enlace', { exact: true }).scrollIntoViewIfNeeded()
    },
    async run(h) {
      await h.pause(800)
      await h.click(h.page.locator('[data-cy="booking-link-practitioners-option"]', { hasText: 'Inés Ramos' }), { after: 700 })
      await h.click(h.page.locator('[data-cy="booking-link-types-option"]', { hasText: 'Primera visita' }), { after: 700 })
      await h.click(h.page.locator('[data-cy="booking-link-channel-option"]', { hasText: 'Instagram' }), { after: 1100 })
      await h.click(h.page.locator('[data-cy="booking-link-copy"]'), { after: 1400 })
      await h.moveAway()
    },
    hold: 2600,
  },

  // App de pacientes -------------------------------------------------------------------
  {
    id: 'portal--app-settings',
    path: '/settings/app',
    ready: '[data-cy="app-join-code-copy"]',
    async run(h) {
      await h.pause(800)
      await h.click(h.page.locator('[data-cy="app-join-code-copy"]'), { after: 1100 })
      await h.click(h.page.locator('[data-cy="app-qr"]'), { after: 1800 })
      await h.moveAway()
    },
    hold: 2400,
  },
  {
    id: 'portal--app-visibility',
    path: '/settings/app',
    ready: '[data-cy="app-join-code-copy"]',
    async prepare(h) {
      const { admin, accountId } = await demo()
      must(await admin.from('accounts').update({ patient_app_features: {}, patient_app_cancel_enabled: false, patient_app_reschedule_enabled: false }).eq('id', accountId).select('id'), 'reset visibility')
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="app-tab-visibilidad"]').click()
      await h.page.locator('[data-cy="app-cancel"]').waitFor()
      await settled(h)
    },
    async run(h) {
      await h.pause(800)
      await h.click(h.page.locator('[data-cy="app-cancel"]'), { after: 1100 })
      await h.click(h.page.locator('[data-cy="app-reschedule"]'), { after: 1100 })
      await h.click(h.page.locator('[data-cy="app-feature-family"]'), { after: 1400 })
      await h.moveAway()
    },
    hold: 2400,
  },
  {
    id: 'portal--app-announcement',
    path: '/settings/app',
    ready: '[data-cy="app-join-code-copy"]',
    async prepare(h) {
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="app-tab-avisos"]').click()
      await h.page.locator('[data-cy="app-notice-new"]').waitFor()
      await settled(h)
    },
    async run(h) {
      await h.click(h.page.locator('[data-cy="app-notice-new"]'), { after: 900 })
      await h.type(h.page.locator('[data-cy="app-notice-title"]'), 'Cerrado el lunes 8 por festivo')
      await h.type(h.page.locator('[data-cy="app-notice-body"]'), 'El lunes 8 la clínica estará cerrada. Si tenías cita, te escribimos para cambiarla.', { delay: 30 })
      await h.pause(600)
      await h.hover(h.page.locator('[data-cy="app-notice-send"]'))
    },
    hold: 2200,
  },
  {
    id: 'portal--app-reviews',
    path: '/settings/app',
    ready: '[data-cy="app-join-code-copy"]',
    async prepare(h) {
      const { admin, accountId } = await demo()
      must(await admin.from('accounts').update({ patient_app_review_enabled: false, patient_app_review_after_visit: 3, patient_app_review_min_stars: 5 }).eq('id', accountId).select('id'), 'reset reviews')
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="app-tab-resenas"]').click()
      await h.page.locator('[data-cy="app-review-enabled"]').waitFor()
      await settled(h)
    },
    async run(h) {
      await h.pause(800)
      await h.click(h.page.locator('[data-cy="app-review-enabled"]'), { after: 1100 })
      await h.select(h.page.locator('[data-cy="app-review-after"]'), { label: '2.ª visita' })
      await h.select(h.page.locator('[data-cy="app-review-stars"]'), { label: '4 o 5 estrellas' })
      await h.pause(1400)
      await h.moveAway()
    },
    hold: 2400,
  },
  {
    id: 'portal--app-brand',
    path: '/settings/app',
    ready: '[data-cy="app-join-code-copy"]',
    async prepare(h) {
      await resetBookingLook()
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="app-tab-marca"]').click()
      await h.page.locator('[data-cy="branding-name"]').waitFor()
      await settled(h)
    },
    async run(h) {
      await h.pause(800)
      await h.click(h.page.locator('[data-cy="branding-preset-0f766e"]'), { after: 1500 })
      await h.type(h.page.locator('[data-cy="branding-name"]'), 'Clínica Demo Valencia', { delay: 45 })
      await h.pause(1600)
      await h.moveAway()
    },
    hold: 2400,
  },

  // Check-in -----------------------------------------------------------------------------
  {
    id: 'checkin--enable-portal',
    path: '/settings/clinics',
    ready: 'text=Clínica Demo',
    async prepare(h) {
      const { admin, clinicId } = await demo()
      await admin.from('check_in_portals').delete().eq('clinic_id', clinicId)
      await h.page.goto(new URL(`/settings/clinics/${clinicId}`, h.page.url()).toString(), { waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="clinic-check-in-portal"]').scrollIntoViewIfNeeded()
      await h.page.waitForTimeout(500)
    },
    async run(h) {
      await h.click(h.page.locator('[data-cy="clinic-check-in-portal-on"]'), { after: 1500 })
      await h.click(h.page.locator('[data-cy="clinic-check-in-portal-identify-national_id"]'), { after: 1100 })
      await h.click(h.page.locator('[data-cy="clinic-check-in-portal-identify-birth_date"]'), { after: 1100 })
      await h.click(h.page.locator('[data-cy="clinic-check-in-portal-copy"]'), { after: 1200 })
      await h.hover(h.page.locator('[data-cy="clinic-check-in-portal-url"]'))
    },
  },
  {
    id: 'checkin--print-sign',
    path: '/settings/app',
    ready: '[data-cy="app-check-in-sign"]',
    async prepare(h) {
      await h.page.context().addInitScript(() => { window.print = () => {} })
      await h.page.locator('[data-cy="app-check-in-sign"]').evaluate((a) => a.removeAttribute('target'))
      await h.page.locator('[data-cy="app-check-in-sign"]').scrollIntoViewIfNeeded()
    },
    async run(h) {
      await h.click(h.page.locator('[data-cy="app-check-in-sign"]'), { after: 2200 })
      await h.hover(h.page.locator('[data-cy="check-in-sign-qr"]'))
    },
  },

  // Ficha del paciente (in the setup practice) ----------------------------------------------
  {
    id: 'settings--patient-types',
    path: '/settings/patient-types',
    as: 'setupOwner',
    ready: '[data-cy="type-add"]',
    async prepare(h) {
      const accountId = await twoFactorOptional()
      await sadmin.from('patient_types').delete().eq('account_id', accountId).eq('name', 'Mayor de 65')
      await reload(h)
      await h.page.locator('[data-cy="type-add"]').waitFor()
    },
    async run(h) {
      await h.pause(700)
      await h.click(h.page.locator('[data-cy="type-add"]'), { after: 700 })
      await h.type(h.page.locator('[data-cy="type-name-input"]'), 'Mayor de 65', { delay: 60 })
      await h.click(h.page.locator('[data-cy="type-colour-amber"]'), { after: 800 })
      await h.click(h.page.locator('[data-cy="type-save"]'), { after: 1500 })
      await h.moveAway()
    },
    hold: 2200,
  },
  {
    id: 'settings--referral-sources',
    path: '/settings/referral-sources',
    as: 'setupOwner',
    ready: '[data-cy="source-add"]',
    async prepare(h) {
      const accountId = await twoFactorOptional()
      await sadmin.from('referral_sources').delete().eq('account_id', accountId).eq('name', 'TikTok')
      await sadmin.from('referral_sources').update({ status: 'active' }).eq('account_id', accountId)
      await reload(h)
      await h.page.locator('[data-cy="source-add"]').waitFor()
    },
    async run(h) {
      await h.pause(700)
      await h.click(h.page.locator('[data-cy="source-add"]'), { after: 600 })
      await h.type(h.page.getByPlaceholder('Ej. TikTok'), 'TikTok', { delay: 70 })
      await h.press('Enter', 1100)
      await h.click(h.page.getByRole('button', { name: 'Desactivar Pasaba por la calle' }), { after: 1500 })
      await h.moveAway()
    },
    hold: 2200,
  },
  {
    id: 'settings--tags',
    path: '/settings/tags',
    as: 'setupOwner',
    ready: '[data-cy="tags-search"]',
    async prepare(h) {
      const accountId = await twoFactorOptional()
      await resetTags(sadmin, accountId)
      await reload(h)
      await h.page.locator('[data-cy="tags-search"]').waitFor()
    },
    async run(h) {
      await h.pause(700)
      await h.type(h.page.locator('[data-cy="tags-search"]'), 'ofi', { delay: 90 })
      await h.click(h.page.locator('[data-cy="tag-rename"]').first(), { after: 900 })
      const input = h.page.locator('[data-cy="tag-rename-input"]')
      await input.fill('')
      await h.type(input, 'Trabajo de oficina', { delay: 45 })
      await h.click(h.page.locator('[data-cy="confirm-dialog-confirm"]'), { after: 1500 })
      await h.moveAway()
    },
    hold: 2200,
  },
  {
    id: 'settings--new-patient-fields',
    path: '/settings/fields',
    as: 'setupOwner',
    ready: '[data-cy="attr-add"]',
    async prepare(h) {
      const accountId = await twoFactorOptional()
      must(await sadmin.from('accounts').update({ new_patient_field_config: {} }).eq('id', accountId).select('id'), 'fields reset')
      await reload(h)
      await h.page.locator('[data-cy="attr-add"]').waitFor()
    },
    async run(h) {
      await h.pause(700)
      await h.select(h.page.getByLabel('Correo electrónico al dar de alta'), { label: 'Obligatorio' })
      await h.select(h.page.getByLabel('Ocupación al dar de alta'), { label: 'Oculto' })
      await h.pause(1600)
      await h.moveAway()
    },
    hold: 2200,
  },
  {
    id: 'settings--custom-field',
    path: '/settings/fields',
    as: 'setupOwner',
    ready: '[data-cy="attr-add"]',
    async prepare(h) {
      const accountId = await twoFactorOptional()
      await sadmin.from('patient_attributes').delete().eq('account_id', accountId).eq('label', 'Deporte que practica')
      await reload(h)
      await h.page.locator('[data-cy="attr-add"]').waitFor()
    },
    async run(h) {
      await h.pause(600)
      await h.click(h.page.locator('[data-cy="attr-add"]'), { after: 800 })
      await h.type(h.page.locator('[data-cy="attr-form-label"]'), 'Deporte que practica', { delay: 50 })
      await h.select(h.page.locator('[data-cy="attr-form-section"]'), { label: 'Administrativo' })
      await h.select(h.page.locator('[data-cy="attr-form-kind"]'), { label: 'Selección única' })
      await h.select(h.page.locator('[data-cy="attr-form-on-add"]'), { label: 'Opcional' })
      const opts = h.page.locator('[data-cy="attr-option"]')
      await h.type(opts.nth(0), 'Running', { delay: 50 })
      await h.type(opts.nth(1), 'Pádel', { delay: 50 })
      await h.click(h.page.locator('[data-cy="attr-option-add"]'), { after: 500 })
      await h.type(opts.nth(2), 'Natación', { delay: 50 })
      await h.click(h.page.locator('[data-cy="attr-form-save"]'), { after: 1500 })
      await h.moveAway()
    },
    hold: 2400,
  },

  // Contenido clínico (in the shared demo practice) --------------------------------------------
  {
    id: 'settings--care-plan-template',
    path: '/settings/care-plans',
    ready: '[data-cy="template-new"]',
    async prepare(h) {
      const { admin, accountId } = await demo()
      await admin.from('care_plan_templates').delete().eq('account_id', accountId).eq('name', 'Plan correctivo')
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="template-new"]').waitFor()
      await settled(h)
    },
    async run(h) {
      await h.pause(700)
      await h.click(h.page.locator('[data-cy="template-new"]'), { after: 800 })
      await h.type(h.page.locator('[data-cy="template-name-input"]'), 'Plan correctivo', { delay: 55 })
      const visits = h.page.locator('[data-cy="template-phase-visits"]')
      await visits.first().fill('3')
      await h.pause(500)
      await h.click(h.page.locator('[data-cy="template-phase-add"]'), { after: 700 })
      await h.pause(600)
      await h.click(h.page.locator('[data-cy="template-save"]'), { after: 1600 })
      await h.moveAway()
    },
    hold: 2400,
  },
  {
    id: 'settings--note-template',
    path: '/settings/note-templates',
    ready: '[data-cy="note-template-new"]',
    async prepare(h) {
      const { admin, accountId } = await demo()
      await admin.from('note_templates').delete().eq('account_id', accountId).eq('name', 'Revisión de seguimiento')
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="note-template-new"]').waitFor()
      await settled(h)
    },
    async run(h) {
      const p = h.page
      await h.pause(600)
      await h.click(p.locator('[data-cy="note-template-new"]'), { after: 800 })
      await h.type(p.locator('[data-cy="note-template-name-input"]'), 'Revisión de seguimiento', { delay: 50 })
      await h.click(p.locator('[data-cy="note-template-type"]', { hasText: 'Revisión' }), { after: 700 })
      await h.click(p.locator('[data-cy="doc-add-block"]'), { after: 600 })
      await h.click(p.getByRole('button', { name: 'Escala del 0 al 10' }), { after: 800 })
      await h.type(p.getByPlaceholder('Pregunta / etiqueta…').last(), 'Dolor hoy', { delay: 60 })
      await h.click(p.locator('[data-cy="doc-add-block"]'), { after: 600 })
      await h.click(p.getByRole('button', { name: 'Respuesta larga' }), { after: 800 })
      await h.type(p.getByPlaceholder('Pregunta / etiqueta…').last(), 'Cómo ha evolucionado', { delay: 55 })
      await h.click(p.locator('[data-cy="note-template-save"]'), { after: 1600 })
      await h.moveAway()
    },
    hold: 2400,
  },
  {
    id: 'settings--note-phrases',
    path: '/settings/note-phrases',
    ready: '[data-cy="note-phrase-new"]',
    async prepare(h) {
      const { admin, accountId } = await demo()
      await admin.from('note_phrases').delete().eq('account_id', accountId).eq('name', 'REV')
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="note-phrase-new"]').waitFor()
      await settled(h)
    },
    async run(h) {
      const p = h.page
      await h.pause(600)
      await h.click(p.locator('[data-cy="note-phrase-new"]'), { after: 800 })
      await h.type(p.locator('[data-cy="note-phrase-name-input"]'), 'REV', { delay: 90 })
      await h.type(p.locator('[data-cy="note-phrase-body-input"]'), 'El paciente acude a revisión y refiere mejoría de los síntomas desde la última visita.', { delay: 22 })
      await h.select(p.locator('[data-cy="note-phrase-section"]'), { label: 'Subjetivo' })
      await h.click(p.locator('[data-cy="note-phrase-type"]', { hasText: 'Revisión' }), { after: 800 })
      await h.click(p.locator('[data-cy="note-phrase-save"]'), { after: 1600 })
      await h.moveAway()
    },
    hold: 2400,
  },
  {
    id: 'patients--doc-template',
    path: '/settings/docs',
    ready: '[data-cy="doc-new"]',
    async prepare(h) {
      const { admin, accountId } = await demo()
      await admin.from('doc_templates').delete().eq('account_id', accountId).in('title', ['Consentimiento de punción seca', 'Plantilla sin título'])
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="doc-new"]').waitFor()
      await settled(h)
    },
    async run(h) {
      const p = h.page
      await h.click(p.locator('[data-cy="doc-new"]'), { after: 900 })
      const title = p.locator('#doc-title-input').or(p.getByPlaceholder('Plantilla sin título')).first()
      await title.fill('')
      await h.type(title, 'Consentimiento de punción seca')
      await h.select(p.locator('#doc-category'), { label: 'Consentimiento' })
      await h.type(p.locator('[data-cy="doc-valid-months"]'), '12')
      await h.click(p.locator('[data-cy="doc-add-block"]'), { after: 600 })
      await h.click(p.getByRole('button', { name: 'Texto', exact: true }).last(), { after: 800 })
      await h.type(p.getByPlaceholder('Contenido de texto…').last(), 'Me han explicado en qué consiste la punción seca y sus posibles molestias.', { delay: 25 })
      await h.click(p.locator('[data-cy="doc-add-block"]'), { after: 600 })
      await h.click(p.getByRole('button', { name: 'Firma', exact: true }).last(), { after: 900 })
      await h.click(p.getByRole('button', { name: 'Guardar', exact: true }).first(), { after: 1500 })
      await h.moveAway()
    },
    hold: 2400,
  },
  {
    id: 'settings--clinical-report-template',
    path: '/settings/letters',
    ready: '[data-cy="letter-template-new"]',
    async prepare(h) {
      const { admin, accountId } = await demo()
      await admin.from('letter_templates').delete().eq('account_id', accountId).in('name', ['Justificante de asistencia', 'Informe sin título'])
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="letter-template-new"]').waitFor()
      await settled(h)
    },
    async run(h) {
      const p = h.page
      await h.pause(600)
      await h.click(p.locator('[data-cy="letter-template-new"]'), { after: 900 })
      const name = p.locator('[data-cy="letter-template-name-input"]')
      await name.fill('')
      await h.type(name, 'Justificante de asistencia', { delay: 50 })
      const body = p.locator('[contenteditable="true"]').first()
      await h.type(body, 'Se certifica que ', { delay: 40 })
      await h.select(p.locator('[data-cy="letter-field-picker"]'), { index: 1 })
      await h.type(body, ' ha acudido hoy a consulta en nuestra clínica.', { delay: 40 })
      await h.pause(900)
      await h.click(p.locator('[data-cy="letter-template-save"]'), { after: 1600 })
      await h.moveAway()
    },
    hold: 2400,
  },
  {
    id: 'clinical--education-library',
    path: '/settings/education',
    ready: '[data-cy="learn-new"]',
    async prepare(h) {
      // Two starter readings, never sent, taken back out so "Añadir las 2" shows.
      const { admin, accountId } = await demo()
      const { data: rows } = await admin.from('learn_articles').select('id').eq('account_id', accountId).in('starter_key', ['frio-o-calor', 'levantar-peso'])
      for (const r of rows ?? []) {
        const { data: sent } = await admin.from('learn_sends').select('id').eq('article_id', r.id).limit(1)
        if (!sent?.length) await admin.from('learn_articles').delete().eq('id', r.id)
      }
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="learn-add-starters"]').waitFor()
    },
    async run(h) {
      await h.hover(h.page.locator('[data-cy="learn-starters"]'))
      await h.click(h.page.locator('[data-cy="learn-add-starters"]'), { after: 1600 })
      await h.scroll(350)
      await h.moveAway()
    },
  },
  {
    id: 'clinical--exercise-library',
    path: '/exercises?section=library',
    ready: '[data-cy="exercises-tab-catalog"]',
    async prepare(h) {
      // Take the shoulder programme back out of the library, if an earlier take added it.
      const { admin, accountId } = await demo()
      await admin.from('exercise_programs').delete().eq('account_id', accountId).eq('name', 'Movilidad de hombro')
      const slugs = ['pendulum', 'cross-body-stretch', 'shoulder-external-rotation', 'wall-angels', 'scapular-retraction']
      const { data: ex } = await admin.from('exercises').select('id').eq('account_id', accountId).in('starter_key', slugs)
      for (const e of ex ?? []) {
        const { data: used } = await admin.from('patient_exercises').select('id').eq('exercise_id', e.id).limit(1)
        const { data: inProgram } = await admin.from('exercise_program_items').select('id').eq('exercise_id', e.id).limit(1)
        if (!used?.length && !inProgram?.length) await admin.from('exercises').delete().eq('id', e.id)
      }
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="exercises-tab-catalog"]').click()
      await h.page.getByText('Movilidad de hombro').first().waitFor()
    },
    async run(h) {
      const card = h.page.locator('li, article, div').filter({ hasText: 'Movilidad de hombro' }).filter({ has: h.page.locator('[data-cy="catalog-program-add"]') }).last()
      await card.scrollIntoViewIfNeeded()
      await h.click(card.locator('[data-cy="catalog-program-add"]'), { after: 2000 })
      await h.moveAway()
    },
  },
]

export default clips
