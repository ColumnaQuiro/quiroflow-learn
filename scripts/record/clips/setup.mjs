// Clips for getting-started, team-roles, settings and security-privacy
// (writer A). See ../README.md.
//
// Most run in the setup practice from ../seed/setup.mjs -- a second, equally
// fictional "Clínica Demo" -- because they add clinics, invite, deactivate and
// switch two-factor on, which would leak into everyone else's clips in the
// shared demo practice. Run `node scripts/record/seed.mjs setup` first.
//
// Order matters a little: Lucía's password clip runs before she enrols in
// two-factor, and the clip that makes two-factor compulsory comes last.
import { writeFile } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { adminClient, userClient, setupContext, resetNuria, resetNewcomer, resetFiles, readState, freshTotp, totp, PEOPLE, NEWCOMER, PASSWORD } from '../seed/setup.mjs'

const here = dirname(fileURLToPath(import.meta.url))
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
async function openMember(h, name) {
  await h.page.getByRole('link', { name: new RegExp(name) }).first().click()
  await h.page.getByRole('heading', { name }).first().waitFor({ timeout: 20000 })
  await h.page.waitForLoadState('networkidle')
}
/**
 * A practice created in the browser starts with English as its language (the
 * database default), so the preferences step would open in English. These
 * clips are recorded in Spanish: once the account exists, set the new owner's
 * language to Spanish before the app reads it back.
 */
async function spanishOnceCreated(page, userId) {
  await page.route('**/rest/v1/rpc/create_account_with_owner', async (route) => {
    const response = await route.fetch()
    if (response.ok()) await admin.from('team_members').update({ language_preference: 'es' }).eq('user_id', userId)
    await route.fulfill({ response })
  })
}
/** A time field: point at it, then set it whole (typing into one lands in whichever segment was clicked). */
async function setTime(h, label, value) {
  const field = h.page.getByLabel(label)
  await h.click(field)
  await field.fill(value)
  await h.pause(500)
}
const stamp = () => new Date().toISOString().replace(/\D/g, '').slice(0, 14)

export default [
  // --- getting started: signing up ------------------------------------------
  {
    id: 'setup--signup',
    path: '/signup',
    as: 'anon',
    ready: 'text=Crea tu cuenta de QuiroFlow',
    // This stack has email confirmation off, so a real signup would skip the
    // "check your email" step every clinic sees. Answer the signup call the
    // way production does -- a user, no session -- and nothing is created.
    async prepare(h) {
      await h.page.route('**/auth/v1/signup**', (route) =>
        route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ id: '00000000-0000-4000-8000-000000000001', aud: 'authenticated', role: '', email: 'carmen.ferrer@example.com', identities: [{ id: 'x', provider: 'email' }], created_at: new Date().toISOString(), user_metadata: {}, app_metadata: { provider: 'email' } }) }),
      )
    },
    async run(h) {
      await h.type(h.page.locator('input[type=email]'), 'carmen.ferrer@example.com')
      await h.type(h.page.locator('input[type=password]'), 'Valencia-2026')
      await h.click(h.page.getByRole('button', { name: 'Crear cuenta' }))
      await h.page.getByText('Revisa tu correo').first().waitFor({ timeout: 20000 })
      await h.moveAway()
    },
    hold: 2600,
  },
  {
    id: 'setup--onboarding-practice',
    path: '/login',
    as: 'anon',
    ready: 'input[type=email]',
    async prepare(h) {
      const email = `alta-${stamp()}@nueva-clinica.test`
      const created = ok(await admin.auth.admin.createUser({ email, password: PASSWORD, email_confirm: true }), 'signup user')
      await spanishOnceCreated(h.page, created.user.id)
      await loginUI(h.page, email)
      if (!h.page.url().includes('/onboarding')) await h.page.goto(new URL('/onboarding', h.page.url()).toString(), { waitUntil: 'networkidle' })
      await h.page.getByText('Configura tu consulta').first().waitFor({ timeout: 20000 })
    },
    async run(h) {
      await h.type(h.page.getByLabel('Tu nombre'), 'Carmen Ferrer')
      await h.click(h.page.getByText('Sí, atiendo pacientes'))
      await h.type(h.page.getByLabel('Nombre de la consulta'), 'Clínica Demo')
      await h.type(h.page.getByLabel('Primera clínica'), 'Valencia')
      await h.hover(h.page.getByText('Página de reservas online', { exact: true }))
      await h.pause(900)
      await h.click(h.page.getByRole('button', { name: 'Crear consulta' }))
      await h.page.getByText('Haz tuyo QuiroFlow').first().waitFor({ timeout: 30000 })
      await h.moveAway()
    },
    hold: 1800,
  },
  {
    id: 'setup--onboarding-preferences',
    path: '/login',
    as: 'anon',
    ready: 'input[type=email]',
    async prepare(h) {
      const email = `alta-${stamp()}@nueva-clinica.test`
      const created = ok(await admin.auth.admin.createUser({ email, password: PASSWORD, email_confirm: true }), 'signup user')
      await spanishOnceCreated(h.page, created.user.id)
      await loginUI(h.page, email)
      if (!h.page.url().includes('/onboarding')) await h.page.goto(new URL('/onboarding', h.page.url()).toString(), { waitUntil: 'networkidle' })
      await h.page.getByLabel('Tu nombre').fill('Carmen Ferrer')
      await h.page.getByText('Sí, atiendo pacientes').click()
      await h.page.getByLabel('Nombre de la consulta').fill('Clínica Demo')
      await h.page.getByLabel('Primera clínica').fill('Valencia')
      await h.page.getByRole('button', { name: 'Crear consulta' }).click()
      await h.page.getByText('Haz tuyo QuiroFlow').first().waitFor({ timeout: 30000 })
    },
    async run(h) {
      await h.click(h.page.getByText('Clara', { exact: true }).first())
      await h.click(h.page.getByText('Español', { exact: true }).first())
      await h.click(h.page.getByRole('button', { name: 'Continuar' }))
      await h.page.getByText('Agenda y reservas online').first().waitFor({ timeout: 20000 })
      await h.pause(1800)
      await h.click(h.page.getByRole('button', { name: 'Empezar' }).or(h.page.getByRole('link', { name: 'Empezar' })).first())
      await h.page.waitForURL(/\/dashboard/, { timeout: 30000 })
      await h.page.getByText('Tu primera visita, a tres pasos').first().waitFor({ timeout: 20000 })
      await h.moveAway()
    },
    hold: 2200,
  },
  // --- first steps (the newcomer's empty practice) --------------------------
  // --- signing in -----------------------------------------------------------
  {
    id: 'setup--sign-in',
    path: '/login',
    as: 'anon',
    ready: 'input[type=email]',
    async prepare() {
      await twoFactorOptional()
    },
    async run(h) {
      await h.type(h.page.locator('input[type=email]'), PEOPLE.alba.email)
      await h.type(h.page.locator('input[type=password]'), PASSWORD)
      await h.click(h.page.getByRole('button', { name: 'Entrar' }))
      await h.page.waitForURL(/\/dashboard/, { timeout: 30000 })
      await h.page.waitForLoadState('networkidle')
      // End on the dashboard with its widgets filled in, not on their skeletons.
      await h.page.waitForFunction(() => !document.querySelector('.skeleton-shimmer, [class*="animate-pulse"]'), null, { timeout: 15000 }).catch(() => {})
      await h.moveAway()
    },
    hold: 2000,
  },
  {
    id: 'setup--forgot-password',
    path: '/login',
    as: 'anon',
    ready: 'input[type=email]',
    async prepare(h) {
      const ctx = await setupContext(admin)
      ok(await admin.auth.admin.updateUserById(ctx.member('elena').user_id, { password: PASSWORD }), 'elena password')
      // The local mail server allows two emails an hour; the reset email
      // itself is not on camera, so answer that call here.
      await h.page.route('**/auth/v1/recover**', (route) => route.fulfill({ status: 200, contentType: 'application/json', body: '{}' }))
    },
    async run(h) {
      await h.click(h.page.getByRole('link', { name: '¿La has olvidado?' }))
      await h.page.getByText('Recupera tu contraseña').first().waitFor({ timeout: 20000 })
      await h.type(h.page.locator('input[type=email]'), PEOPLE.elena.email)
      await h.click(h.page.getByRole('button', { name: 'Enviar enlace' }))
      await h.pause(2200)
      // "Opens the link in the email": the same token the email carries.
      const { data, error } = await admin.auth.admin.generateLink({ type: 'recovery', email: PEOPLE.elena.email })
      if (error) throw error
      await h.page.goto(new URL(`/reset-password#token_hash=${data.properties.hashed_token}&type=recovery`, h.page.url()).toString(), { waitUntil: 'networkidle' })
      await h.page.getByText('Elige una contraseña nueva').first().waitFor({ timeout: 20000 })
      await h.type(h.page.getByLabel('Contraseña nueva', { exact: true }), 'Valencia-Ruzafa-26')
      await h.type(h.page.getByLabel('Repite la contraseña nueva', { exact: true }), 'Valencia-Ruzafa-26')
      await h.click(h.page.getByRole('button', { name: 'Cambiar contraseña' }))
      await h.page.waitForURL((u) => !u.pathname.startsWith('/reset-password'), { timeout: 30000 })
      await h.page.waitForLoadState('networkidle')
      await h.moveAway()
    },
    hold: 2000,
  },
  {
    id: 'setup--two-factor-code',
    path: '/login',
    as: 'anon',
    ready: 'input[type=email]',
    async prepare() {
      await twoFactorOptional()
    },
    async run(h) {
      const { jordiSecret } = await readState()
      await h.type(h.page.locator('input[type=email]'), PEOPLE.jordi.email)
      await h.type(h.page.locator('input[type=password]'), PASSWORD)
      await h.click(h.page.getByRole('button', { name: 'Entrar' }))
      const code = h.page.getByLabel('Código de verificación')
      await code.waitFor({ timeout: 30000 })
      await h.pause(900)
      await h.type(code, await freshTotp(jordiSecret, 5500), { delay: 140 })
      await h.page.waitForURL(/\/dashboard/, { timeout: 30000 })
      await h.page.waitForLoadState('networkidle')
      // End on the dashboard with its widgets filled in, not on their skeletons.
      await h.page.waitForFunction(() => !document.querySelector('.skeleton-shimmer, [class*="animate-pulse"]'), null, { timeout: 15000 }).catch(() => {})
      await h.moveAway()
    },
    hold: 2000,
  },
  // --- your account ---------------------------------------------------------
  // --- getting help ---------------------------------------------------------
  {
    id: 'setup--help-assistant',
    path: '/dashboard',
    as: 'setupOwner',
    ready: 'nav',
    async prepare(h) {
      await twoFactorOptional()
      // The assistant needs the model and the published help centre, neither
      // of which this local stack has: answer as it does, from these articles.
      await h.page.route('**/api/support/ask', (route) =>
        route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({
            available: true,
            answer: 'Ve a Ajustes › Equipo y pulsa «Invitar». Escribe su email, elige el rol «Recepción» y desmarca «Atenderá pacientes»: así no ocupa una plaza de profesional. Pulsa «Crear invitación» y le llegará un enlace para crear su usuario y entrar en tu clínica.',
            sources: ['https://learn.quiroflow.com/es/articles/team-roles/inviting-your-team'],
          }),
        }),
      )
    },
    async run(h) {
      await h.click(h.page.getByRole('button', { name: 'Soporte' }).first())
      await h.type(h.page.getByPlaceholder('Haz una pregunta…'), '¿Cómo invito a una recepcionista?')
      await h.click(h.page.getByRole('button', { name: 'Enviar' }).first())
      await h.page.getByText('Ve a Ajustes › Equipo').first().waitFor({ timeout: 20000 })
      await h.pause(800)
      await h.hover(h.page.getByRole('link', { name: /↗/ }).first())
    },
    hold: 2600,
  },
  // --- team -----------------------------------------------------------------
  // --- settings -------------------------------------------------------------
  // --- security & privacy ---------------------------------------------------
]

async function openMemberFilmed(h, name) {
  await h.click(h.page.getByRole('link', { name: new RegExp(name) }).first())
  await h.page.getByRole('heading', { name }).first().waitFor({ timeout: 20000 })
  await h.page.waitForLoadState('networkidle')
  await h.pause(500)
}
void openMember
void totp
void userClient
void NEWCOMER
