'use server'

// Server actions : envoyées en POST, avec la vérification d'origine intégrée à Next.js
// (protection CSRF). La clé ne passe donc jamais dans une URL.
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { COOKIE_NAME, cookieOptions, createSessionToken, isValidKey } from '@/lib/cvAdmin'

export async function unlockCvAdmin(formData: FormData) {
  const input = formData.get('key')

  if (typeof input !== 'string' || input.length > 512 || !isValidKey(input)) {
    // ralentit les essais en série
    await new Promise((resolve) => setTimeout(resolve, 1500))
    redirect('/cv/unlock?error=1')
  }

  const { value, expires } = createSessionToken()
  const store = await cookies()
  store.set(COOKIE_NAME, value, { ...cookieOptions, expires })
  redirect('/cv')
}

export async function lockCvAdmin() {
  const store = await cookies()
  // mêmes attributs que lors de la création, sinon le navigateur refuse la suppression
  store.set(COOKIE_NAME, '', { ...cookieOptions, maxAge: 0 })
  redirect('/cv')
}
