// Clips for the Settings pages of «Lo que vendes» (Servicios, Productos y stock,
// Bonos, Bonos regalo, Membresías) and «Cobros y facturas» (Pagos, Facturación,
// Recibos, VeriFactu, Terceros), and Superbills, which only a clinic in the
// United States has: its clip switches Clínica Ejemplo to the US region for
// the length of the recording and back to Europe after it.
//
// The pages that change how a whole account issues facturas (fiscal data, IVA,
// receipts, VeriFactu) are recorded in the second practice, Clínica Ejemplo
// (seed/billing.mjs), so the shared demo clinic's own settings never move.
// Nothing here reaches Stripe or the AEAT: where a page would ask them, the
// request is answered in the browser with page.route().
import { demo, scrollToEl, ejemplo, signInAsEjemplo, must } from './billing/shared.mjs'

/** Answers `GET /rest/v1/accounts?...stripe...` with a Stripe account, so pages that need Stripe show their connected state. */
async function fakeStripeKey(h) {
  await h.page.route('**/rest/v1/accounts?*stripe_publishable_key*', async (route) => {
    const res = await route.fetch()
    const body = await res.json().catch(() => null)
    const patch = (o) => ({ ...o, stripe_publishable_key: 'pk_test_demo' })
    await route.fulfill({ response: res, json: Array.isArray(body) ? body.map(patch) : patch(body ?? {}) })
  })
}

/** The VeriFactu settings as the page reads them, with the platform key present so no clip shows QuiroFlow's own set-up warning. */
async function fakePlatformKey(h) {
  await h.page.route('**/api/verifactu/settings', async (route) => {
    if (route.request().method() !== 'GET') return route.continue()
    const res = await route.fetch()
    const body = await res.json()
    await route.fulfill({ response: res, json: { ...body, platformKeyConfigured: true } })
  })
}

export default [
  // Lo que vendes -------------------------------------------------------------------
  {
    id: 'settings--services',
    path: '/settings/services',
    ready: '[data-cy="services-settings"][data-ready="true"]',
    async prepare(h) {
      const { admin, accountId } = await demo()
      await admin.from('services_products').delete().eq('account_id', accountId).eq('kind', 'service').eq('name', 'Vendaje funcional')
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="services-settings"][data-ready="true"]').waitFor({ timeout: 20000 })
    },
    async run(h) {
      await h.pause(500)
      await h.click(h.page.locator('[data-cy="service-add"]'))
      await h.type(h.page.locator('[data-cy="service-new-name"]'), 'Vendaje funcional')
      await h.type(h.page.locator('[data-cy="service-new-price"]'), '15')
      await h.click(h.page.locator('[data-cy="service-new-save"]'), { after: 1200 })
      await h.hover(h.page.locator('[data-cy="services-tax-line"]'))
      await h.moveAway()
    },
    hold: 1800,
  },
  {
    id: 'billing--product-create',
    path: '/settings/products',
    ready: '[data-cy="product-new"]',
    async prepare(h) {
      const { admin, accountId } = await demo()
      await admin.from('services_products').delete().eq('account_id', accountId).eq('name', 'Plantillas de silicona')
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="products-settings"][data-ready="true"]').waitFor({ timeout: 20000 })
    },
    async run(h) {
      await h.click(h.page.locator('[data-cy="product-new"]'))
      await h.type(h.page.locator('[data-cy="product-name"]'), 'Plantillas de silicona')
      await h.type(h.page.locator('[data-cy="product-price"]'), '18')
      await h.type(h.page.locator('[data-cy="product-min"]'), '3')
      await h.click(h.page.locator('[data-cy="product-save"]'), { after: 1400 })
      await h.click(h.page.locator('[data-cy="product-receive"]'))
      await h.type(h.page.locator('[data-cy="receive-units"]'), '10')
      await h.type(h.page.locator('[data-cy="receive-cost"]'), '7')
      await h.type(h.page.locator('[data-cy="receive-supplier"]'), 'Distribuciones Demo')
      await h.click(h.page.locator('[data-cy="receive-save"]'), { after: 1800 })
      await h.moveAway()
    },
    hold: 2200,
  },
  {
    id: 'billing--bono-create',
    path: '/settings/packages',
    ready: '[data-cy="package-add"]',
    async prepare(h) {
      const { admin, accountId } = await demo()
      await admin.from('packages').delete().eq('account_id', accountId).eq('name', 'Bono espalda 10 sesiones')
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="settings-list"][data-ready="true"]').waitFor({ timeout: 20000 })
    },
    async run(h) {
      await h.click(h.page.locator('[data-cy="package-add"]'))
      await h.type(h.page.locator('[data-cy="package-name-input"]'), 'Bono espalda 10 sesiones')
      const sessions = h.page.locator('[data-cy="package-sessions-input"]')
      await sessions.fill('')
      await h.type(sessions, '10')
      await h.type(h.page.locator('[data-cy="package-price-input"]'), '400')
      await h.hover(h.page.locator('[data-cy="package-per-session"]'))
      await h.pause(700)
      await h.click(h.page.locator('[data-cy="package-save"]'), { after: 1600 })
      // Once created, its plazos: two payments of 210 EUR.
      await h.click(h.page.locator('[data-cy="package-option-add"]'))
      const n = h.page.locator('[data-cy="package-option-installments"]')
      await n.fill('')
      await h.type(n, '2')
      const amount = h.page.locator('[data-cy="package-option-amount"]')
      await amount.fill('')
      await h.type(amount, '210')
      await h.click(h.page.locator('[data-cy="package-option-save"]'), { after: 1800 })
      await h.moveAway()
    },
    hold: 2200,
  },
  {
    id: 'settings--bono-expiry',
    path: '/settings/packages',
    ready: '[data-cy="package-add"]',
    async prepare(h) {
      const { admin, accountId } = await demo()
      await admin.from('packages').update({ expires_after_count: null, expires_after_unit: null }).eq('account_id', accountId).eq('name', 'Bono 10 sesiones')
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="settings-list"][data-ready="true"]').waitFor({ timeout: 20000 })
    },
    async run(h) {
      await h.click(h.page.locator('[data-cy="package-row"]').filter({ hasText: 'Bono 10 sesiones' }).first())
      await h.select(h.page.locator('[data-cy="package-expiry-select"]'), { label: 'Caduca' })
      const count = h.page.locator('[data-cy="package-expiry-count"]')
      await count.fill('')
      await h.type(count, '12')
      await h.select(h.page.locator('[data-cy="package-expiry-unit"]'), { label: 'meses' })
      await h.click(h.page.locator('[data-cy="package-expiry-from-first"]'), { after: 1400 })
      await h.hover(h.page.locator('[data-cy="package-expiry-example"]'))
    },
    hold: 2400,
  },
  {
    id: 'settings--bonos-order',
    path: '/settings/packages',
    ready: '[data-cy="package-sort"]',
    async prepare(h) {
      await h.page.locator('[data-cy="settings-list"][data-ready="true"]').waitFor({ timeout: 20000 })
    },
    async run(h) {
      await h.click(h.page.locator('[data-cy="package-sort"]'), { after: 1200 })
      await h.click(h.page.locator('[data-cy="package-sort-price_desc"]'), { after: 1400 })
      await h.click(h.page.locator('[data-cy="package-sort"]'), { after: 1000 })
      await h.click(h.page.locator('[data-cy="package-sort-name"]'), { after: 1400 })
    },
    hold: 1600,
  },
  {
    id: 'billing--gift-settings',
    path: '/settings/gift-vouchers',
    ready: '[data-cy="gift-settings"]',
    async prepare(h) {
      const { admin, accountId } = await demo()
      await admin.from('gift_voucher_settings').delete().eq('account_id', accountId)
      // The demo clinic has no Stripe: this page offers «Habilitar» only once it does.
      await fakeStripeKey(h)
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="gift-settings"][data-ready="true"]').waitFor({ timeout: 20000 })
      await h.page.locator('[data-cy="gift-open"]').waitFor({ timeout: 10000 })
    },
    async run(h) {
      await h.click(h.page.locator('[data-cy="gift-open"]'), { after: 1100 })
      await h.type(h.page.locator('[data-cy="gift-new-amount"]'), '75')
      await h.click(h.page.locator('[data-cy="gift-add-amount"]'), { after: 900 })
      await h.click(h.page.locator('[data-cy="gift-items-all"]'), { after: 800 })
      await h.click(h.page.locator('[data-cy="gift-item"][data-name="Bono 5 sesiones"]').locator('[data-cy="gift-item-toggle"]'), { after: 1000 })
      await h.select(h.page.locator('[data-cy="gift-valid"]'), { label: '18 meses' })
      await h.pause(900)
      await h.moveAway()
    },
    hold: 2000,
  },
  {
    id: 'settings--gift-sold',
    path: '/settings/gift-vouchers',
    ready: '[data-cy="gift-tab-sold"]',
    async prepare(h) {
      await h.page.locator('[data-cy="gift-settings"][data-ready="true"]').waitFor({ timeout: 20000 })
    },
    async run(h) {
      await h.click(h.page.locator('[data-cy="gift-tab-sold"]'), { after: 1600 })
      await h.moveAway()
    },
    hold: 1800,
  },
  {
    id: 'billing--membership-plan',
    path: '/settings/memberships',
    ready: '[data-cy="membership-add"]',
    async prepare(h) {
      const { admin, accountId } = await demo()
      await admin.from('memberships').delete().eq('account_id', accountId).eq('name', 'Pilates terapéutico mensual')
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="settings-list"][data-ready="true"]').waitFor({ timeout: 20000 })
    },
    async run(h) {
      await h.click(h.page.locator('[data-cy="membership-add"]'))
      await h.type(h.page.locator('[data-cy="membership-name-input"]'), 'Pilates terapéutico mensual')
      await h.type(h.page.locator('[data-cy="membership-price-input"]'), '59')
      await h.hover(h.page.locator('[data-cy="membership-period-input"]'))
      await h.pause(700)
      await h.click(h.page.locator('[data-cy="membership-save"]'), { after: 1800 })
      await h.moveAway()
    },
    hold: 2000,
  },

  // Cobros y facturas ---------------------------------------------------------------
  {
    id: 'billing--payment-methods',
    path: '/settings/payments',
    ready: '[data-cy="payments-settings"]',
    async prepare(h) {
      const { admin, accountId } = await demo()
      await admin.from('payment_methods').delete().eq('account_id', accountId).eq('key', 'cheque')
      await admin.from('payment_methods').delete().eq('account_id', accountId).eq('name', 'Cheque')
      await admin.from('payment_methods').update({ is_active: true }).eq('account_id', accountId).eq('key', 'other')
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="method-row"]').first().waitFor({ timeout: 20000 })
    },
    async run(h) {
      await h.pause(600)
      await h.click(h.page.locator('[data-cy="method-add-open"]'))
      await h.type(h.page.locator('[data-cy="method-new-name"]'), 'Cheque')
      await h.click(h.page.locator('[data-cy="method-add"]'), { after: 1400 })
      const other = h.page.locator('[data-cy="method-row"]').filter({ hasText: 'Otro' }).locator('[data-cy="method-active"]')
      await h.click(other, { after: 1400 })
      await h.moveAway()
    },
    hold: 1800,
  },
  {
    id: 'settings--payments-status',
    path: '/settings/payments',
    ready: '[data-cy="payments-settings"]',
    async prepare(h) {
      // The demo clinic has no Stripe: show the page as it reads once it is connected (test mode), nothing saved.
      await h.page.route('**/rest/v1/accounts?*stripe_connect_account_id*', async (route) => {
        if (route.request().method() === 'PATCH') return route.fulfill({ json: [{ id: 'demo' }] })
        const res = await route.fetch()
        const body = await res.json().catch(() => null)
        const patch = (o) => ({ ...o, stripe_connect_account_id: 'acct_1DemoClinica', stripe_app_payments_enabled: false })
        await route.fulfill({ response: res, json: Array.isArray(body) ? body.map(patch) : patch(body ?? {}) })
      })
      await h.page.route('**/rest/v1/accounts?id=eq.*', async (route) => {
        if (route.request().method() !== 'PATCH') return route.fallback()
        await route.fulfill({ json: [{ id: 'demo' }] })
      })
      await h.page.route('**/api/stripe/test-connection', (route) => route.fulfill({ json: { livemode: false } }))
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="stripe-status"]').filter({ hasText: 'Conectado' }).waitFor({ timeout: 20000 })
      await scrollToEl(h, h.page.locator('#h-collections'), 90)
    },
    async run(h) {
      await h.pause(600)
      await h.hover(h.page.locator('[data-cy="stripe-open"]'))
      await h.pause(900)
      await h.click(h.page.locator('[data-cy="stripe-app-payments-toggle"]'), { after: 1600 })
      await h.moveAway()
    },
    hold: 1800,
  },
  {
    id: 'invoices--fiscal-data',
    path: '/settings/invoicing',
    ready: '[data-cy="invoicing-settings"]',
    async prepare(h) {
      const { admin, accountId, clinicId } = await ejemplo()
      must(await admin.from('clinics').update({ legal_name: null, tax_id: null, invoice_footer_text: null }).eq('id', clinicId).select('id'), 'clear fiscal data')
      must(await admin.from('accounts').update({ verifactu_mode: 'off', verifactu_production_from: null, verifactu_sender: 'own_certificate' }).eq('id', accountId).select('id'), 'verifactu off')
      await signInAsEjemplo(h, '/settings/invoicing', '[data-cy="fiscal-clinic-toggle"]')
    },
    async run(h) {
      await h.pause(600)
      await h.click(h.page.locator('[data-cy="fiscal-clinic-toggle"]').first(), { after: 1300 })
      await h.type(h.page.locator('[data-cy="clinic-legal-name"]'), 'Clínica Ejemplo, S.L.')
      await h.type(h.page.locator('[data-cy="clinic-tax-id"]'), 'B12345674')
      await h.type(h.page.locator('[data-cy="clinic-footer"]'), 'Clínica Ejemplo, S.L. · Inscrita en el Registro Mercantil de Valencia')
      await h.click(h.page.locator('[data-cy="invoicing-status"]'), { after: 1800 })
      await h.click(h.page.locator('[data-cy="fiscal-clinic-toggle"]').first(), { after: 1200 })
    },
    hold: 2400,
  },
  {
    id: 'settings--invoicing',
    path: '/settings/invoicing',
    ready: '[data-cy="invoicing-settings"]',
    async prepare(h) {
      const { admin, accountId, clinicId } = await ejemplo()
      must(await admin.from('clinics').update({ legal_name: 'Clínica Ejemplo, S.L.', tax_id: 'B12345674' }).eq('id', clinicId).select('id'), 'fiscal data')
      must(await admin.from('accounts').update({ factura_tax_rate_bp: 0, factura_tax_exemption_code: 'E1' }).eq('id', accountId).select('id'), 'exempt')
      await signInAsEjemplo(h, '/settings/invoicing', '[data-cy="tax-exempt"]')
      await scrollToEl(h, h.page.locator('#h-tax'), 90)
    },
    async run(h) {
      await h.pause(700)
      await h.click(h.page.locator('[data-cy="tax-taxed"]'), { after: 1200 })
      const rate = h.page.locator('[data-cy="tax-rate"]')
      await rate.fill('')
      await h.type(rate, '21')
      await h.click(h.page.locator('[data-cy="factura-numbering"] h3'), { after: 1400 })
      await h.hover(h.page.locator('[data-cy="factura-prefix"]'))
      await h.pause(800)
      await h.click(h.page.locator('[data-cy="tax-exempt"]'), { after: 1400 })
    },
    hold: 2000,
  },
  {
    id: 'invoices--receipt-content',
    path: '/settings/receipts',
    ready: '[data-cy="receipt-settings"]',
    async prepare(h) {
      const { admin, accountId } = await ejemplo()
      must(await admin.from('accounts').update({ show_dob_on_invoices: false, show_ssn_on_invoices: false, show_taxes_on_invoices: true, hide_invoice_balance: false, hide_account_balance: false, hide_payments_on_invoices: false, hide_provider_on_invoices: false, hide_next_visit_on_invoices: false, hide_logo_on_invoices: false }).eq('id', accountId).select('id'), 'receipt defaults')
      await signInAsEjemplo(h, '/settings/receipts', '[data-cy="receipt-show-dob"]')
      await scrollToEl(h, h.page.locator('#h-rec'), 70)
    },
    async run(h) {
      await h.pause(700)
      await h.click(h.page.locator('[data-cy="receipt-show-dob"]'), { after: 1000 })
      await h.click(h.page.locator('[data-cy="receipt-show-ssn"]'), { after: 1000 })
      await h.click(h.page.locator('[data-cy="receipt-show-account"]'), { after: 1000 })
      await h.click(h.page.locator('[data-cy="receipt-show-next"]'), { after: 1400 })
    },
    hold: 2400,
  },
  {
    id: 'settings--receipts',
    path: '/settings/receipts',
    ready: '[data-cy="receipt-settings"]',
    async prepare(h) {
      const { admin, accountId } = await ejemplo()
      must(await admin.from('accounts').update({ invoice_email_subject: null, invoice_email_body: null }).eq('id', accountId).select('id'), 'receipt email')
      await signInAsEjemplo(h, '/settings/receipts', '[data-cy="receipt-email-subject"]')
      await scrollToEl(h, h.page.locator('#h-email'), 120)
    },
    async run(h) {
      await h.pause(600)
      await h.type(h.page.locator('[data-cy="receipt-email-subject"]'), 'El recibo de tu visita')
      await h.type(h.page.locator('[data-cy="receipt-email-body"]'), 'Hola {{patient_name}}, te adjuntamos el recibo de tu visita en {{clinic_name}}.', { delay: 35 })
      await h.click(h.page.locator('#h-email'), { after: 1800 })
    },
    hold: 2200,
  },
  {
    id: 'invoices--verifactu-mode',
    path: '/settings/verifactu',
    ready: '[data-cy="verifactu-settings"]',
    async prepare(h) {
      const { admin, accountId, clinicId } = await ejemplo()
      // A clinic with its NIF and QuiroFlow sending for it, so the page has nothing to warn about once a mode is on.
      must(await admin.from('clinics').update({ legal_name: 'Clínica Ejemplo, S.L.', tax_id: 'B12345674' }).eq('id', clinicId).select('id'), 'fiscal data')
      must(await admin.from('accounts').update({ verifactu_mode: 'off', verifactu_production_from: null, verifactu_sender: 'colaboracion_social' }).eq('id', accountId).select('id'), 'verifactu off')
      must(await admin.from('verifactu_delegations').upsert({ account_id: accountId, route: 'colaboracion_social', accepted_at: new Date().toISOString(), signed_document_uploaded_at: new Date().toISOString(), signed_document_name: 'representacion-firmada.pdf' }).select('account_id'), 'delegation')
      await fakePlatformKey(h)
      await signInAsEjemplo(h, '/settings/verifactu', '[data-cy="verifactu-settings"]')
    },
    async run(h) {
      await h.pause(700)
      await h.hover(h.page.locator('[aria-labelledby="h-status"]'))
      await h.pause(900)
      await h.click(h.page.locator('[data-cy="verifactu-mode-test"]'), { after: 1100 })
      await h.click(h.page.locator('[data-cy="verifactu-save"]'), { after: 1800 })
      await h.hover(h.page.locator('[aria-labelledby="h-status"]'))
    },
    hold: 2400,
  },
  {
    id: 'invoices--verifactu-who-sends',
    path: '/settings/verifactu',
    ready: '[data-cy="verifactu-settings"]',
    async prepare(h) {
      const { admin, accountId, clinicId } = await ejemplo()
      must(await admin.from('clinics').update({ legal_name: 'Clínica Ejemplo, S.L.', tax_id: 'B12345674' }).eq('id', clinicId).select('id'), 'fiscal data')
      must(await admin.from('accounts').update({ verifactu_mode: 'test', verifactu_production_from: null, verifactu_sender: 'own_certificate' }).eq('id', accountId).select('id'), 'verifactu test')
      must(await admin.from('verifactu_delegations').delete().eq('account_id', accountId).select('account_id'), 'no delegation')
      await fakePlatformKey(h)
      await signInAsEjemplo(h, '/settings/verifactu', '[data-cy="verifactu-sender"]')
      await scrollToEl(h, h.page.locator('[data-cy="verifactu-sender"]'), 40)
    },
    async run(h) {
      await h.pause(700)
      await h.click(h.page.locator('[data-cy="verifactu-sender-colaboracion"]'), { after: 1100 })
      await h.click(h.page.locator('[data-cy="verifactu-sender-save"]'), { after: 1800 })
      await h.page.evaluate(() => document.querySelector('main, [class*="overflow-y-auto"]')?.scrollTo?.({ top: 0 }))
      await h.pause(900)
      await h.click(h.page.locator('[data-cy="verifactu-sign-open"]'), { after: 1800 })
    },
    hold: 2600,
  },
  {
    id: 'settings--verifactu-certificate',
    path: '/settings/verifactu',
    ready: '[data-cy="verifactu-settings"]',
    async prepare(h) {
      const { admin, accountId, clinicId } = await ejemplo()
      must(await admin.from('clinics').update({ legal_name: 'Clínica Ejemplo, S.L.', tax_id: 'B12345674' }).eq('id', clinicId).select('id'), 'fiscal data')
      must(await admin.from('accounts').update({ verifactu_mode: 'test', verifactu_production_from: null, verifactu_sender: 'own_certificate' }).eq('id', accountId).select('id'), 'verifactu test')
      must(await admin.from('verifactu_delegations').delete().eq('account_id', accountId).select('account_id'), 'no delegation')
      await fakePlatformKey(h)
      await signInAsEjemplo(h, '/settings/verifactu', '[data-cy="verifactu-certificate"]')
      await scrollToEl(h, h.page.locator('[data-cy="verifactu-certificate"]'), 60)
    },
    async run(h) {
      await h.pause(700)
      await h.select(h.page.locator('[data-cy="verifactu-certificate"] select'), { label: 'Sello de empresa' })
      await h.page.locator('[data-cy="verifactu-cert-file"]').setInputFiles({ name: 'certificado-ejemplo.p12', mimeType: 'application/x-pkcs12', buffer: Buffer.from('demo') })
      await h.pause(900)
      await h.type(h.page.locator('[data-cy="verifactu-cert-password"]'), 'contraseña-demo')
      await h.hover(h.page.locator('[data-cy="verifactu-cert-upload"]'))
    },
    hold: 2200,
  },
  {
    id: 'billing--third-party-create',
    path: '/settings/third-parties',
    ready: '[data-cy="tp-new"]',
    async prepare(h) {
      const { admin, accountId } = await demo()
      await admin.from('third_parties').delete().eq('account_id', accountId).eq('name', 'Mutua Costa Azul Demo')
      await h.page.reload({ waitUntil: 'networkidle' })
      await h.page.locator('[data-cy="settings-list"][data-ready="true"]').waitFor({ timeout: 20000 })
    },
    async run(h) {
      await h.click(h.page.locator('[data-cy="tp-new"]'))
      await h.type(h.page.locator('[data-cy="tp-name"]'), 'Mutua Costa Azul Demo')
      await h.type(h.page.locator('[data-cy="tp-tax-id"]'), 'A00000001')
      await h.click(h.page.locator('[data-cy="tp-save"]'), { after: 1500 })
      await h.click(h.page.locator('[data-cy="tp-rate-open"]'))
      await h.select(h.page.locator('[data-cy="tp-rate-type"]'), { label: 'Osteopatía' })
      await h.type(h.page.locator('[data-cy="tp-rate-pays"]'), '28')
      await h.type(h.page.locator('[data-cy="tp-form"] input[inputmode="decimal"]').nth(1), '17')
      await h.click(h.page.locator('[data-cy="tp-rate-add"]'), { after: 1800 })
      await h.click(h.page.locator('[data-cy="tp-close"]'), { after: 1500 })
    },
    hold: 2000,
  },
  {
    id: 'settings--superbills',
    path: '/settings/receipts',
    ready: '[data-cy="receipt-settings"]',
    async prepare(h) {
      const { admin, accountId } = await ejemplo()
      const back = async () => must(await admin.from('accounts').update({ region: 'eu' }).eq('id', accountId).select('id'), 'region back to eu')
      try {
        must(await admin.from('accounts').update({ region: 'us' }).eq('id', accountId).select('id'), 'region us')
        const { data: members } = await admin.from('team_members').select('id').eq('account_id', accountId).eq('is_practitioner', true)
        for (const m of members ?? []) must(await admin.from('team_members').update({ npi: null, credentials: null }).eq('id', m.id).select('id'), 'clear npi')
        must(await admin.from('accounts').update({ superbill_diagnoses_adult: [] }).eq('id', accountId).select('id'), 'clear dx')
        await signInAsEjemplo(h, '/settings/superbills', '[data-cy="superbill-settings"][data-ready="true"]')
        await scrollToEl(h, h.page.locator('#h-sb-team'), 90)
      } catch (e) {
        await back()
        throw e
      }
      this._back = back
    },
    async run(h) {
      try {
        await h.pause(700)
        await h.type(h.page.locator('[data-cy="superbill-credentials"]').first(), 'DC')
        await h.type(h.page.locator('[data-cy="superbill-npi"]').first(), '1234567893')
        await h.press('Tab', 900)
        await scrollToEl(h, h.page.locator('#h-sb-dx'), 90)
        await h.pause(700)
        await h.type(h.page.locator('[data-cy="superbill-dx-adult"]'), 'M99.01, M99.02, M99.03')
        await h.press('Tab', 1400)
      } finally {
        await this._back?.()
      }
    },
    hold: 2000,
  },
]
