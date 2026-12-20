// Clips for the Settings pages of the first group (Conexiones, Clínica,
// Agenda), Mi cuenta and Suscripción, and the clips that start on them
// (team, roles, security, first steps). Redesign of 19 Dec 2026: group tabs
// across the top, label-left rows, autosave, side panels, ⋯ menus.
//
// Most run in the setup practice from ../seed/setup.mjs -- a second, equally
// fictional "Clínica Demo" -- because they add clinics, invite, deactivate and
// switch two-factor on, which would leak into everyone else's clips in the
// shared demo practice. Run `node scripts/record/seed.mjs setup` first.
//
// Order matters a little: Lucía's password clip runs before she enrols in
// two-factor, and the clip that makes two-factor compulsory comes last.
import { adminClient, setupContext, resetNuria, resetNewcomer, readState, freshTotp, PEOPLE, PASSWORD } from '../seed/setup.mjs'

const admin = adminClient()

function ok(r, what) {
  if (r.error) throw new Error(`${what}: ${r.error.message}`)
  return r.data
}
/** Two-factor is never left compulsory: every owner clip would land on the code screen. */
async function twoFactorOptional() {
  const { accountId } = await setupContext(admin)
  ok(await admin.from('accounts').update({ require_two_factor: false }).eq('id', accountId), 'optional 2fa')
  // What the own-hours and absence clips leave on Marc would show in every later team screen.
  await admin.from('team_members').update({ business_hours: null }).eq('account_id', accountId)
  await admin.from('staff_absences').delete().eq('account_id', accountId)
  // The profile clip renames Marc; later clips look people up by name.
  await admin.from('team_members').update({ full_name: PEOPLE.marc.name, color: PEOPLE.marc.color }).eq('account_id', accountId).like('full_name', 'Marc Soler%')
  // The "Alicante" clinic the add-clinic clip makes would otherwise show in every later clip's clinic switcher.
  const { data: extra } = await admin.from('clinics').select('id').eq('account_id', accountId).eq('name', 'Alicante')
  for (const c of extra ?? []) {
    await admin.from('team_member_clinics').delete().eq('clinic_id', c.id)
    await admin.from('calendar_resources').delete().eq('clinic_id', c.id)
    await admin.from('clinics').delete().eq('id', c.id)
  }
}
/** Signs in through the real form, off camera. */
async function loginUI(page, email, password = PASSWORD, secret) {
  await page.goto(new URL('/login', page.url()).toString(), { waitUntil: 'networkidle' })
  await page.locator('input[type=email]').fill(email)
  await page.locator('input[type=password]').fill(password)
  await page.locator('button[type=submit]').click()
  if (secret) {
    await page.getByLabel('Código de verificación').waitFor({ timeout: 30000 })
    await page.getByLabel('Código de verificación').fill(await freshTotp(secret))
  }
  await page.waitForURL((u) => !/\/(login|two-factor)/.test(u.pathname), { timeout: 30000 })
  await page.waitForLoadState('networkidle')
}
/** A time field: point at it, then set it whole (typing into one lands in whichever segment was clicked). */
async function setTime(h, label, value) {
  const field = h.page.getByLabel(label)
  await h.click(field)
  await field.fill(value)
  await field.press('Tab')
  await h.pause(500)
}
async function openMemberFilmed(h, name) {
  await h.click(h.page.getByRole('link', { name: new RegExp(name) }).first())
  await h.page.getByRole('heading', { name }).first().waitFor({ timeout: 20000 })
  await h.page.waitForLoadState('networkidle')
  await h.pause(500)
}
/** Waits for the "Guardado" a redesigned page shows once it has saved by itself. */
async function saved(h) {
  await h.page.getByText('Guardado', { exact: true }).first().waitFor({ timeout: 15000 }).catch(() => {})
  await h.pause(700)
}
const goto = (h, path) => h.page.goto(new URL(path, h.page.url()).toString(), { waitUntil: 'networkidle' })

export default [
  // --- the Settings home and Conexiones -------------------------------------
  {
    id: 'settings--overview',
    path: '/settings',
    as: 'setupOwner',
    ready: '[data-cy="settings-home"]',
    async prepare() {
      await twoFactorOptional()
    },
    async run(h) {
      await h.pause(900)
      await h.hover(h.page.locator('[data-cy="settings-home-link-clinics"]'))
      await h.click(h.page.locator('[data-cy="settings-search"]'))
      await h.type(h.page.locator('[data-cy="settings-search"]'), 'sala', { delay: 130, after: 1800 })
      await h.press('Enter', 1800)
      await h.moveAway()
    },
    hold: 2000,
  },
  {
    id: 'settings--integrations',
    path: '/settings/integrations',
    as: 'setupOwner',
    ready: '[data-cy="integration-connect-whatsapp"]',
    async prepare() {
      await twoFactorOptional()
    },
    async run(h) {
      await h.pause(700)
      await h.hover(h.page.locator('[data-cy="integration-instagram"]'))
      await h.click(h.page.locator('[data-cy="integration-connect-whatsapp"]'), { after: 1800 })
      await h.page.getByText('¿Qué número vas a conectar?').first().waitFor({ timeout: 15000 })
      await h.pause(900)
      await h.press('Escape', 700)
      await h.click(h.page.locator('[data-cy="integration-connect-metaAds"]'), { after: 1800 })
      await h.page.getByText('Solo lectura: nada aquí puede crear anuncios').first().waitFor({ timeout: 15000 })
      await h.pause(700)
      await h.moveAway()
    },
    hold: 2000,
  },

  // --- Clínica: Clínicas -----------------------------------------------------
  {
    id: 'settings--add-clinic',
    path: '/settings/clinics',
    as: 'setupOwner',
    ready: '[data-cy="clinic-add"]',
    async prepare(h) {
      await twoFactorOptional()
      await h.page.reload({ waitUntil: 'networkidle' })
    },
    async run(h) {
      await h.click(h.page.locator('[data-cy="clinic-add"]'))
      const dialog = h.page.getByRole('dialog')
      await dialog.waitFor()
      await h.type(dialog.getByLabel('Nombre'), 'Alicante')
      await h.click(dialog.getByRole('button', { name: 'Añadir sede' }))
      await h.page.waitForURL(/\/settings\/clinics\/[0-9a-f-]+/, { timeout: 20000 })
      await h.page.waitForLoadState('networkidle')
      await h.pause(500)
      await h.type(h.page.locator('[data-cy="clinic-address"]'), 'Avenida Inventada 8, 03001 Alicante')
      await h.press('Tab', 400)
      await h.type(h.page.locator('[data-cy="clinic-phone"]'), '965 000 111')
      await h.press('Tab', 400)
      await saved(h)
      await h.moveAway()
    },
    hold: 1800,
  },
  {
    id: 'settings--clinic-hours',
    path: '/settings/clinics',
    as: 'setupOwner',
    ready: '[data-cy="clinic-add"]',
    async prepare(h) {
      await twoFactorOptional()
      const ctx = await setupContext(admin)
      ok(await admin.from('clinics').update({ business_hours: { mon: [], tue: [], wed: [], thu: [], fri: [], sat: [], sun: [] } }).eq('id', ctx.clinicId), 'no hours')
      await goto(h, `/settings/clinics/${ctx.clinicId}#horario`)
      await h.page.getByRole('switch', { name: 'Abierto el lunes' }).scrollIntoViewIfNeeded()
      await h.page.mouse.wheel(0, -120)
    },
    async run(h) {
      await h.click(h.page.getByRole('switch', { name: 'Abierto el lunes' }))
      await h.click(h.page.getByRole('switch', { name: 'Abierto el martes' }))
      await h.click(h.page.locator('[data-day="mon"] [data-cy="hours-add-range"]'))
      await setTime(h, 'Lunes, tramo 2, abre', '16:00')
      await saved(h)
      await h.moveAway()
      // Leave the clinic open as the seed has it.
      ok(await admin.from('clinics').update({ business_hours: { mon: [['09:00', '14:00'], ['16:00', '20:00']], tue: [['09:00', '14:00'], ['16:00', '20:00']], wed: [['09:00', '14:00'], ['16:00', '20:00']], thu: [['09:00', '14:00'], ['16:00', '20:00']], fri: [['09:00', '14:00']] } }).eq('id', (await setupContext(admin)).clinicId), 'hours back')
    },
    hold: 1600,
  },
  {
    id: 'settings--holidays',
    path: '/settings/clinics',
    as: 'setupOwner',
    ready: '[data-cy="clinic-add"]',
    async prepare(h) {
      await twoFactorOptional()
      const ctx = await setupContext(admin)
      ok(await admin.from('clinics').update({ holiday_region: null, holidays_auto: false, holidays_loaded_through: null }).eq('id', ctx.clinicId), 'holidays off')
      await admin.from('availability_blocks').delete().eq('clinic_id', ctx.clinicId).is('practitioner_id', null).is('room_id', null)
      await goto(h, `/settings/clinics/${ctx.clinicId}#cierres`)
      await h.page.getByLabel('Comunidad autónoma').scrollIntoViewIfNeeded()
    },
    async run(h) {
      await h.select(h.page.getByLabel('Comunidad autónoma'), { label: 'Comunitat Valenciana' })
      await h.click(h.page.getByRole('switch', { name: /Cerrar en los festivos oficiales/ }).first())
      await h.page.getByText('oficial', { exact: true }).first().waitFor({ timeout: 20000 })
      await h.pause(600)
      await h.scroll(300)
    },
    hold: 2000,
  },
  {
    id: 'settings--closure',
    path: '/settings/clinics',
    as: 'setupOwner',
    ready: '[data-cy="clinic-add"]',
    async prepare(h) {
      await twoFactorOptional()
      const ctx = await setupContext(admin)
      // No official holidays here: the closure should be the only row, and 19 March is one of them in Valencia.
      ok(await admin.from('clinics').update({ holiday_region: null, holidays_auto: false, holidays_loaded_through: null }).eq('id', ctx.clinicId), 'holidays off')
      await admin.from('availability_blocks').delete().eq('clinic_id', ctx.clinicId).is('practitioner_id', null).is('room_id', null)
      await goto(h, `/settings/clinics/${ctx.clinicId}#cierres`)
      await h.page.locator('[data-cy="closure-add"]').scrollIntoViewIfNeeded()
    },
    async run(h) {
      const y = new Date().getFullYear() + (new Date().getMonth() > 2 ? 1 : 0)
      await h.click(h.page.locator('[data-cy="closure-add"]'))
      await h.click(h.page.getByLabel('Desde'))
      await h.page.getByLabel('Desde').fill(`${y}-03-19`)
      await h.pause(400)
      await h.click(h.page.getByLabel('Hasta (incluido)'))
      await h.page.getByLabel('Hasta (incluido)').fill(`${y}-03-19`)
      await h.pause(400)
      await h.type(h.page.getByLabel('Motivo (opcional)'), 'Fallas: San José')
      await h.click(h.page.locator('[data-cy="closure-save"]'))
      await h.page.getByText('Fallas: San José').first().waitFor({ timeout: 20000 })
      await h.pause(600)
      await h.moveAway()
    },
    hold: 2000,
  },

  // --- Clínica: Tipo de clínica ---------------------------------------------
  {
    id: 'settings--clinic-type',
    path: '/settings/clinic-type',
    as: 'setupOwner',
    ready: '[data-cy="clinic-type-settings"][data-ready="true"]',
    async prepare(h) {
      await twoFactorOptional()
      const { accountId } = await setupContext(admin)
      ok(await admin.from('accounts').update({ clinic_types: ['chiropractic'], hidden_modules: [] }).eq('id', accountId), 'clinic type reset')
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="clinic-type-settings"][data-ready="true"]').waitFor()
    },
    async run(h) {
      await h.click(h.page.locator('[data-cy="clinic-type-kinds"]'))
      await h.click(h.page.locator('[data-test="clinic-type-physiotherapy"]'), { after: 1400 })
      await h.press('Escape', 900)
      await h.click(h.page.locator('[data-cy="clinic-type-kinds"]'))
      await h.click(h.page.locator('[data-test="clinic-type-physiotherapy"]'), { after: 1200 })
      await h.press('Escape', 600)
      await h.click(h.page.locator('[data-cy="clinic-module-posture"]'), { after: 1000 })
      await saved(h)
      await h.moveAway()
    },
    hold: 1800,
  },

  // --- Clínica: Equipo -------------------------------------------------------
  {
    id: 'team--invite',
    path: '/settings/team',
    as: 'setupOwner',
    ready: '[data-cy="team-invite"]',
    async prepare(h) {
      await twoFactorOptional()
      const { accountId } = await setupContext(admin)
      await admin.from('account_invites').delete().eq('account_id', accountId).eq('full_name', 'Sonia Gil')
      // No mail provider locally; the dialog only needs to hear it was sent.
      await h.page.route('**/api/invites/send', (route) => route.fulfill({ status: 200, contentType: 'application/json', body: '{"sent":true}' }))
      await h.page.reload({ waitUntil: 'networkidle' })
    },
    async run(h) {
      await h.click(h.page.locator('[data-cy="team-invite"]'))
      const dialog = h.page.getByRole('dialog')
      await dialog.waitFor()
      await h.type(dialog.getByLabel('Email'), 'sonia.gil@example.com')
      await h.type(dialog.getByLabel('Nombre (opcional)'), 'Sonia Gil')
      await h.select(dialog.getByLabel('Rol'), { label: 'Recepción' })
      await h.click(dialog.getByText('Atenderá pacientes').first())
      await h.click(dialog.getByRole('button', { name: 'Crear invitación' }))
      await h.page.getByText('Invitación creada').first().waitFor({ timeout: 20000 })
      await h.moveAway()
    },
    hold: 2600,
  },
  {
    id: 'team--link-imported',
    path: '/settings/team',
    as: 'setupOwner',
    // No `ready` on the imported-names section: a previous run linked them,
    // so it only reappears once prepare() has unlinked them again.
    ready: '[data-cy="team-invite"]',
    async prepare(h) {
      await twoFactorOptional()
      const { accountId } = await setupContext(admin)
      ok(await admin.from('appointments').update({ practitioner_id: null }).eq('account_id', accountId).like('external_reference', 'setup-import-%'), 'unlink')
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.getByText('Nombres importados sin vincular').first().waitFor({ timeout: 20000 })
      await h.page.getByText('Nombres importados sin vincular').first().scrollIntoViewIfNeeded()
    },
    async run(h) {
      await h.select(h.page.getByLabel(/Vincular Dr\. Ejemplo a/), { label: PEOPLE.marc.name })
      await h.click(h.page.getByRole('button', { name: 'Vincular', exact: true }).first())
      const dialog = h.page.getByRole('dialog')
      await dialog.waitFor()
      await h.pause(900)
      await h.click(dialog.getByRole('button', { name: 'Vincular', exact: true }))
      await h.pause(1500)
      await h.moveAway()
    },
    hold: 1800,
  },
  {
    id: 'team--change-role',
    path: '/settings/team',
    as: 'setupOwner',
    ready: '[data-cy="team-invite"]',
    async prepare() {
      await twoFactorOptional()
      const ctx = await setupContext(admin)
      const frontDesk = ctx.roles.find((r) => r.name === 'Front Desk')
      ok(await admin.from('team_members').update({ role_id: frontDesk.id }).eq('id', ctx.member('elena').id), 'elena role')
    },
    async run(h) {
      await openMemberFilmed(h, 'Elena Ruiz')
      await h.select(h.page.locator('[data-cy="member-role"]'), { label: 'Profesional' })
      await saved(h)
      await h.moveAway()
    },
    hold: 1800,
  },
  {
    id: 'team--own-hours',
    path: '/settings/team',
    as: 'setupOwner',
    ready: '[data-cy="team-invite"]',
    async prepare() {
      await twoFactorOptional()
      const ctx = await setupContext(admin)
      ok(await admin.from('team_members').update({ business_hours: null }).eq('id', ctx.member('marc').id), 'marc hours')
    },
    async run(h) {
      await openMemberFilmed(h, 'Marc Soler')
      await h.click(h.page.getByRole('tab', { name: 'Agenda' }).or(h.page.getByRole('button', { name: 'Agenda', exact: true })).first())
      await h.click(h.page.locator('[data-cy="member-hours-set"]'))
      // Tuesday morning and Thursday afternoon.
      await h.click(h.page.getByRole('switch', { name: 'Abierto el martes' }), { after: 400 })
      await h.click(h.page.getByRole('switch', { name: 'Abierto el jueves' }), { after: 400 })
      await setTime(h, 'Jueves, tramo 1, abre', '16:00')
      await setTime(h, 'Jueves, tramo 1, cierra', '20:00')
      await saved(h)
      await h.moveAway()
    },
    hold: 1800,
  },
  {
    id: 'team--absence',
    path: '/settings/team',
    as: 'setupOwner',
    ready: '[data-cy="team-invite"]',
    async prepare() {
      await twoFactorOptional()
      const ctx = await setupContext(admin)
      ok(await admin.from('staff_absences').delete().eq('team_member_id', ctx.member('marc').id), 'absences')
      await admin.from('availability_blocks').delete().eq('practitioner_id', ctx.member('marc').id)
    },
    async run(h) {
      await openMemberFilmed(h, 'Marc Soler')
      await h.click(h.page.getByRole('button', { name: 'Más acciones' }))
      await h.click(h.page.locator('[data-cy="member-absence-add"]'))
      await h.page.getByRole('button', { name: 'Baja médica' }).scrollIntoViewIfNeeded()
      await h.click(h.page.getByRole('button', { name: 'Baja médica' }))
      await h.type(h.page.getByLabel('Nota para el equipo (opcional)'), 'Lesión de espalda. Sus pacientes, con Alba.')
      await h.click(h.page.locator('[data-cy="member-absence-save"]'))
      await h.page.locator('[data-cy="member-absence-move"]').waitFor({ timeout: 20000 })
      await h.hover(h.page.locator('[data-cy="member-absence-move"]'))
    },
    hold: 2400,
  },
  {
    id: 'team--deactivate',
    path: '/settings/team',
    as: 'setupOwner',
    ready: '[data-cy="team-invite"]',
    async prepare(h) {
      await twoFactorOptional()
      await resetNuria(admin)
      await h.page.reload({ waitUntil: 'networkidle' })
    },
    async run(h) {
      await openMemberFilmed(h, 'Nuria Vidal')
      await h.click(h.page.getByRole('button', { name: 'Más acciones' }))
      await h.click(h.page.locator('[data-cy="member-deactivate"]'))
      const dialog = h.page.getByRole('dialog')
      await dialog.waitFor()
      await h.select(dialog.locator('[data-cy="member-reassign"]'), { label: PEOPLE.marc.name })
      await h.click(dialog.getByRole('button', { name: 'Desactivar', exact: true }))
      await h.page.getByText('Desactivados', { exact: false }).first().waitFor({ timeout: 30000 })
      await h.pause(1200)
      await h.moveAway()
    },
    hold: 2200,
  },
  {
    id: 'team--make-owner',
    path: '/settings/team',
    as: 'setupOwner',
    ready: '[data-cy="team-invite"]',
    async prepare() {
      await twoFactorOptional()
      const ctx = await setupContext(admin)
      ok(await admin.from('team_members').update({ is_owner: false }).eq('id', ctx.member('lucia').id), 'lucia not owner')
    },
    async run(h) {
      await openMemberFilmed(h, 'Lucía Pérez')
      await h.click(h.page.locator('[data-cy="member-owner"]'))
      const dialog = h.page.getByRole('dialog')
      await dialog.waitFor()
      await h.pause(900)
      await h.click(dialog.getByRole('button', { name: 'Hacer propietario' }))
      await h.pause(1400)
      await h.moveAway()
      // Put her back for the clips that show her as front desk.
      const ctx = await setupContext(admin)
      ok(await admin.from('team_members').update({ is_owner: false }).eq('id', ctx.member('lucia').id), 'lucia not owner')
    },
    hold: 1600,
  },

  // --- Clínica: Roles y permisos --------------------------------------------
  {
    id: 'team--new-role',
    path: '/settings/roles',
    as: 'setupOwner',
    ready: 'text=Nuevo rol',
    async prepare(h) {
      await twoFactorOptional()
      const ctx = await setupContext(admin)
      for (const r of ctx.roles.filter((x) => x.name === 'Profesional sénior')) await admin.from('account_roles').delete().eq('id', r.id)
      await h.page.reload({ waitUntil: 'networkidle' })
    },
    async run(h) {
      await h.click(h.page.getByRole('button', { name: 'Nuevo rol' }).first())
      const dialog = h.page.getByRole('dialog')
      await dialog.waitFor()
      await h.type(dialog.getByLabel('Nombre'), 'Profesional sénior')
      await h.select(dialog.getByLabel('Empezar con los permisos de'), { label: 'Profesional' })
      await h.click(dialog.getByRole('button', { name: 'Crear y editar' }))
      await h.page.waitForURL(/\/settings\/roles\/[0-9a-f-]+/, { timeout: 20000 })
      await h.page.waitForLoadState('networkidle')
      await h.pause(600)
      await h.click(h.page.getByRole('radio', { name: 'Todos', exact: true }).first())
      await h.click(h.page.locator('[data-cy="role-tab-comunicacion"]'))
      await h.click(h.page.getByRole('switch', { name: /Bandeja de entrada/ }).first())
      await saved(h)
      await h.moveAway()
    },
    hold: 1800,
  },
  {
    id: 'team--role-tabs',
    path: '/settings/roles',
    as: 'setupOwner',
    ready: 'text=Nuevo rol',
    async prepare(h) {
      await twoFactorOptional()
      const ctx = await setupContext(admin)
      const front = ctx.roles.find((r) => r.name === 'Front Desk')
      await goto(h, `/settings/roles/${front.id}`)
      await h.page.locator('[data-cy="role-tab-ver"]').waitFor()
    },
    async run(h) {
      for (const tab of ['pacientes', 'notas', 'dinero', 'comunicacion', 'ajustes']) {
        await h.click(h.page.locator(`[data-cy="role-tab-${tab}"]`), { after: 1300 })
      }
      await h.click(h.page.locator('[data-cy="role-tab-ver"]'), { after: 1000 })
      await h.moveAway()
    },
    hold: 1600,
  },

  // --- Agenda: Tipos de cita, Cambios y cancelaciones, Salas -----------------
  {
    id: 'settings--new-type',
    path: '/settings/appointment-types',
    as: 'setupOwner',
    ready: 'text=Nuevo tipo',
    async prepare(h) {
      await twoFactorOptional()
      const { accountId } = await setupContext(admin)
      await admin.from('appointment_types').delete().eq('account_id', accountId).eq('name', 'Masaje deportivo')
      await h.page.reload({ waitUntil: 'networkidle' })
    },
    async run(h) {
      await h.click(h.page.getByRole('button', { name: 'Nuevo tipo' }).first())
      const dialog = h.page.getByRole('dialog')
      await dialog.waitFor()
      await h.type(dialog.getByLabel('Nombre'), 'Masaje deportivo')
      await dialog.getByLabel('Duración (min)').fill('')
      await h.type(dialog.getByLabel('Duración (min)'), '45')
      await dialog.getByLabel('Precio (€)').fill('')
      await h.type(dialog.getByLabel('Precio (€)'), '50')
      await h.click(dialog.getByRole('button', { name: 'Crear y completar' }))
      await h.page.waitForURL(/appointment-types\/[0-9a-f-]+/, { timeout: 20000 })
      await h.page.waitForLoadState('networkidle')
      await h.pause(600)
      await h.select(h.page.locator('[data-cy="type-stage"]'), { label: 'Ajuste' })
      await h.click(h.page.getByRole('button', { name: 'Guardar cambios' }))
      await h.pause(1200)
      await h.moveAway()
    },
    hold: 1800,
  },
  {
    id: 'settings--type-online',
    path: '/settings/appointment-types',
    as: 'setupOwner',
    ready: 'text=Nuevo tipo',
    async prepare(h) {
      await twoFactorOptional()
      const { accountId } = await setupContext(admin)
      ok(await admin.from('appointment_types').update({ online_booking_enabled: false, online_bookable_by: 'all', online_bypass_practitioner: false }).eq('account_id', accountId).eq('name', 'Primera visita'), 'reset type')
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.getByRole('link', { name: /Primera visita/ }).first().click()
      await h.page.waitForURL(/appointment-types\/[0-9a-f-]+/)
      await h.page.waitForLoadState('networkidle')
      await h.page.locator('[data-cy="type-tab-online"]').click()
      await h.page.locator('[data-cy="type-online"]').waitFor()
    },
    async run(h) {
      await h.click(h.page.locator('[data-cy="type-online"]'), { after: 900 })
      await h.click(h.page.getByRole('radio', { name: 'Pacientes nuevos' }).or(h.page.getByRole('button', { name: 'Pacientes nuevos' })).first())
      await h.click(h.page.getByRole('switch', { name: /El paciente no elige profesional/ }).first())
      await h.click(h.page.getByRole('button', { name: 'Guardar cambios' }))
      await h.pause(1200)
      await h.moveAway()
    },
    hold: 1800,
  },
  {
    id: 'settings--type-per-practitioner',
    path: '/settings/appointment-types',
    as: 'setupOwner',
    ready: 'text=Nuevo tipo',
    async prepare(h) {
      await twoFactorOptional()
      const { accountId } = await setupContext(admin)
      const { data: t } = await admin.from('appointment_types').select('id').eq('account_id', accountId).eq('name', 'Ajuste').single()
      await admin.from('appointment_type_overrides').delete().eq('appointment_type_id', t.id)
      await goto(h, `/settings/appointment-types/${t.id}#profesionales`)
      await h.page.getByLabel('Duración de Marc Soler').scrollIntoViewIfNeeded()
    },
    async run(h) {
      await h.type(h.page.getByLabel('Duración de Marc Soler'), '45')
      await h.type(h.page.getByLabel('Precio de Marc Soler'), '50')
      await h.click(h.page.getByRole('button', { name: 'Guardar cambios' }))
      await h.pause(1200)
      await h.moveAway()
    },
    hold: 1800,
  },
  {
    id: 'calendar--policies-fees',
    path: '/settings/reschedule-reasons',
    as: 'setupOwner',
    ready: '[data-cy="fee-row"]',
    async prepare(h) {
      await twoFactorOptional()
      const { accountId } = await setupContext(admin)
      await admin.from('accounts').update({ scheduling_policy_fee_cents: null }).eq('id', accountId)
      await admin.from('reschedule_reasons').delete().eq('account_id', accountId).eq('name', 'Llega tarde del trabajo')
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="fee-row"]').first().waitFor()
    },
    async run(h) {
      await h.click(h.page.locator('[data-fee="scheduling_policy_fee_cents"] [data-cy="fee-switch"]'))
      await h.pause(500)
      await h.type(h.page.getByLabel(/Tarifa de reprogramación/), '10')
      await h.press('Tab', 1200)
      await h.type(h.page.getByPlaceholder('Añade un motivo, ej. Profesional de baja'), 'Llega tarde del trabajo')
      await h.click(h.page.locator('[data-cy="reason-new-save"]'), { after: 1400 })
      await h.moveAway()
    },
    hold: 1800,
  },
  {
    id: 'settings--rooms',
    path: '/settings/rooms',
    as: 'setupOwner',
    ready: '[data-cy="room-add"]',
    async prepare(h) {
      await twoFactorOptional()
      const { accountId } = await setupContext(admin)
      await admin.from('calendar_resources').delete().eq('account_id', accountId).eq('name', 'Sala 2')
      await h.page.reload({ waitUntil: 'networkidle' })
    },
    async run(h) {
      await h.click(h.page.locator('[data-cy="room-add"]'))
      await h.type(h.page.locator('[data-cy="room-new-name"]'), 'Sala 2')
      await h.click(h.page.locator('[data-cy="room-new-save"]'))
      await h.pause(1200)
      await h.moveAway()
    },
    hold: 1800,
  },

  // --- Mi cuenta y Suscripción ------------------------------------------------
  {
    id: 'setup--account-profile',
    path: '/dashboard',
    as: 'setupMarc',
    ready: 'nav',
    async prepare(h) {
      const ctx = await setupContext(admin)
      ok(await admin.from('team_members').update({ full_name: PEOPLE.marc.name, color: PEOPLE.marc.color }).eq('id', ctx.member('marc').id), 'marc')
      await goto(h, '/account')
      await h.page.locator('[data-cy="account-name"]').waitFor()
    },
    async run(h) {
      const name = h.page.locator('[data-cy="account-name"]')
      await h.click(name)
      await h.press('End')
      await h.type(name, ' Puig')
      await h.press('Tab', 600)
      await h.click(h.page.locator('[data-cy="account-color"]'))
      await h.click(h.page.locator('[data-cy="account-palette"] [role="radio"]').nth(13))
      await h.pause(700)
      await h.click(h.page.getByRole('combobox', { name: 'Idioma' }).or(h.page.getByLabel('Idioma')).first())
      await h.press('Escape', 500)
      await saved(h)
      await h.moveAway()
    },
    hold: 1800,
  },
  {
    id: 'setup--account-password',
    path: '/account',
    as: 'setupReception',
    ready: '[data-cy="account-name"]',
    async prepare(h) {
      await h.page.getByRole('tab', { name: 'Seguridad' }).or(h.page.getByRole('button', { name: 'Seguridad', exact: true })).first().click()
      await h.page.locator('[data-cy="account-password-open"]').waitFor()
    },
    async run(h) {
      await h.click(h.page.locator('[data-cy="account-password-open"]'))
      await h.type(h.page.getByLabel('Nueva contraseña'), 'Valencia-Ruzafa-27')
      await h.type(h.page.getByLabel('Repítela'), 'Valencia-Ruzafa-27')
      await h.click(h.page.locator('[data-cy="account-password-submit"]'))
      await h.pause(1400)
      await h.click(h.page.getByRole('button', { name: 'Cerrar las demás' }))
      await h.pause(900)
      await h.moveAway()
      // Back to the seed password, for the clips that sign Lucía in.
      const ctx = await setupContext(admin)
      ok(await admin.auth.admin.updateUserById(ctx.member('lucia').user_id, { password: PASSWORD }), 'lucia password back')
    },
    hold: 1800,
  },
  {
    id: 'security--enable-2fa',
    path: '/account',
    as: 'setupReception',
    ready: '[data-cy="account-name"]',
    async prepare(h) {
      const ctx = await setupContext(admin)
      const uid = ctx.member('lucia').user_id
      const { data } = await admin.auth.admin.mfa.listFactors({ userId: uid })
      for (const f of data?.factors ?? []) await admin.auth.admin.mfa.deleteFactor({ userId: uid, id: f.id })
      // Removing a factor ends the sessions: sign in again, then open the account.
      if ((data?.factors ?? []).length) await loginUI(h.page, PEOPLE.lucia.email)
      await goto(h, '/account')
      await h.page.locator('[data-cy="account-name"]').waitFor()
      await h.page.getByRole('tab', { name: 'Seguridad' }).or(h.page.getByRole('button', { name: 'Seguridad', exact: true })).first().click()
      await h.page.locator('[data-cy="account-two-factor-on"]').waitFor()
    },
    async run(h) {
      await h.click(h.page.locator('[data-cy="account-two-factor-on"]'))
      await h.page.getByText('Escanea este código con la app').first().waitFor({ timeout: 20000 })
      await h.pause(1400)
      await h.click(h.page.locator('[data-cy="account-two-factor-show-key"]'))
      await h.pause(900)
      // The key the screen shows, as the app would read it from the QR.
      const secret = await h.page.locator('[data-testid="two-factor-secret"]').getAttribute('data-secret')
      await h.type(h.page.locator('#two-factor-enroll-code'), await freshTotp(secret, 5500), { delay: 120 })
      await h.click(h.page.getByRole('dialog').getByRole('button', { name: 'Activar', exact: true }).or(h.page.getByRole('button', { name: 'Activar', exact: true }).last()))
      await h.page.getByText(/Activada/).first().waitFor({ timeout: 20000 })
      await h.moveAway()
    },
    hold: 2000,
  },
  {
    id: 'setup--ai-assistants',
    path: '/account',
    as: 'setupOwner',
    ready: '[data-cy="account-name"]',
    async prepare() {
      await twoFactorOptional()
    },
    async run(h) {
      await h.click(h.page.getByRole('tab', { name: 'Asistentes de IA' }).or(h.page.getByRole('button', { name: 'Asistentes de IA', exact: true })).first(), { after: 1200 })
      await h.hover(h.page.locator('[data-cy="account-ai-how"]'))
      await h.pause(900)
      await h.moveAway()
    },
    hold: 2200,
  },
  {
    id: 'settings--subscription',
    path: '/subscription',
    as: 'setupOwner',
    ready: 'text=Tu plan',
    async prepare() {
      await twoFactorOptional()
    },
    async run(h) {
      await h.pause(900)
      await h.hover(h.page.getByRole('heading', { name: 'Suscripción' }).first())
      await h.scroll(400)
      await h.pause(900)
      await h.scroll(-400)
      await h.moveAway()
    },
    hold: 1800,
  },

  // --- first steps (the newcomer's empty practice) --------------------------
  {
    id: 'setup--first-steps-type',
    path: '/dashboard',
    as: 'setupNew',
    ready: 'text=Para empezar',
    async prepare(h) {
      await resetNewcomer('type', admin)
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.getByText('Para empezar').first().waitFor()
    },
    async run(h) {
      await h.click(h.page.getByRole('link', { name: 'Añadir tipo' }).or(h.page.getByRole('button', { name: 'Añadir tipo' })).first())
      const dialog = h.page.getByRole('dialog')
      await dialog.waitFor({ timeout: 20000 })
      await h.type(dialog.getByLabel('Nombre'), 'Primera visita')
      await dialog.getByLabel('Duración (min)').fill('')
      await h.type(dialog.getByLabel('Duración (min)'), '45')
      await dialog.getByLabel('Precio (€)').fill('')
      await h.type(dialog.getByLabel('Precio (€)'), '60')
      await h.click(dialog.getByRole('button', { name: 'Crear y completar' }))
      await h.page.waitForURL(/appointment-types\/[0-9a-f-]+/, { timeout: 20000 })
      await h.page.waitForLoadState('networkidle')
      await h.pause(900)
      await h.click(h.page.getByRole('link', { name: 'Panel' }).first())
      await h.page.getByText('Para empezar').first().waitFor({ timeout: 20000 })
      await h.moveAway()
    },
    hold: 2200,
  },

  {
    id: 'setup--first-steps-book',
    path: '/dashboard',
    as: 'setupNew',
    ready: 'text=Para empezar',
    async prepare(h) {
      await resetNewcomer('book', admin)
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.getByText('Para empezar').first().waitFor()
    },
    async run(h) {
      await h.click(h.page.getByRole('link', { name: 'Abrir la agenda' }).or(h.page.getByRole('button', { name: 'Abrir la agenda' })).first())
      await h.page.waitForURL(/\/calendar/, { timeout: 20000 })
      await h.page.waitForLoadState('networkidle')
      await h.pause(1500)
    },
    hold: 2000,
  },

  // --- last: it makes two-factor compulsory, and every other owner clip resets that.
  {
    id: 'security--require-2fa',
    path: '/login',
    as: 'anon',
    ready: 'input[type=email]',
    async prepare(h) {
      await twoFactorOptional()
      const ctx = await setupContext(admin)
      for (const k of ['marc', 'elena']) {
        const uid = ctx.member(k).user_id
        const { data } = await admin.auth.admin.mfa.listFactors({ userId: uid })
        for (const f of data?.factors ?? []) await admin.auth.admin.mfa.deleteFactor({ userId: uid, id: f.id })
      }
      const { jordiSecret } = await readState()
      await loginUI(h.page, PEOPLE.jordi.email, PASSWORD, jordiSecret)
      await goto(h, '/settings/team')
      await h.page.getByText('Exigir verificación en dos pasos').first().waitFor()
    },
    async run(h) {
      await h.click(h.page.locator('[data-cy="team-row-no-2fa"]').first())
      await h.pause(1200)
      await h.click(h.page.getByRole('link', { name: 'Equipo' }).first())
      await h.page.getByText('Exigir verificación en dos pasos').first().waitFor()
      await h.click(h.page.getByRole('switch', { name: /Exigir verificación en dos pasos/ }).first())
      const dialog = h.page.getByRole('dialog')
      await dialog.waitFor()
      await h.pause(1200)
      await h.click(dialog.getByRole('button', { name: 'Exigirla' }))
      await h.pause(1500)
      await h.moveAway()
      await twoFactorOptional()
    },
    hold: 1600,
  },
]
