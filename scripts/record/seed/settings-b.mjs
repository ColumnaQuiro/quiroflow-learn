// Extras for the Settings clips of «Para tus pacientes», «Ficha del paciente»
// and «Contenido clínico» (clips/settings-b.mjs): in the setup practice of
// seed/setup.mjs, a few origins and four invented patients who carry tags, so
// the Origen and Etiquetas pages have something to show without touching the
// shared demo clinic. Safe to run again: everything is looked up first.
//
// Needs `node scripts/record/seed.mjs setup` to have run once.
import { adminClient, setupContext } from './setup.mjs'

export const TAGGED = [
  { first: 'Lola', last: 'Rubio Ferrer', tags: ['Deportista', 'Oficina'] },
  { first: 'Ismael', last: 'Cano Pons', tags: ['Deportista'] },
  { first: 'Berta', last: 'Sala Mir', tags: ['Embarazo', 'Oficina'] },
  { first: 'Gael', last: 'Moreno Vidal', tags: ['Deportista'] },
]
export const ORIGINS = ['Google', 'Instagram', 'Recomendación de un paciente', 'Pasaba por la calle']

/** The tags back as seeded, whatever an earlier take renamed or removed. */
export async function resetTags(admin, accountId) {
  for (const p of TAGGED) {
    await admin.from('patients').update({ tags: p.tags }).eq('account_id', accountId).eq('first_name', p.first).eq('last_name', p.last)
  }
}

export default async function seedSettingsB() {
  const admin = adminClient()
  const { accountId, clinicId } = await setupContext(admin)
  for (const name of ORIGINS) {
    const { data } = await admin.from('referral_sources').select('id').eq('account_id', accountId).eq('name', name)
    if (!data?.length) {
      const { error } = await admin.from('referral_sources').insert({ account_id: accountId, name })
      if (error) throw new Error(`origin ${name}: ${error.message}`)
    }
  }
  for (const p of TAGGED) {
    const { data } = await admin.from('patients').select('id').eq('account_id', accountId).eq('first_name', p.first).eq('last_name', p.last)
    if (!data?.length) {
      const { error } = await admin.from('patients').insert({ account_id: accountId, clinic_id: clinicId, first_name: p.first, last_name: p.last, preferred_language: 'es', tags: p.tags })
      if (error) throw new Error(`patient ${p.first}: ${error.message}`)
    }
  }
  await resetTags(admin, accountId)
}
