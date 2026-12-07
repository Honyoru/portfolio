// Accès admin du CV : clé secrète (CV_ADMIN_KEY) + cookie de session signé.
// Ce fichier ne doit être importé que par du code serveur (pages, server actions).
import { createHmac, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'

const MIN_KEY_LENGTH = 32
const SESSION_DAYS = 30
const isProd = process.env.NODE_ENV === 'production'

// Préfixe __Host- : cookie forcément Secure, sur "/", sans domaine (pas de sous-domaine)
export const COOKIE_NAME = isProd ? '__Host-cv_admin' : 'cv_admin'

export const cookieOptions = {
  httpOnly: true, // illisible par JavaScript (protège d'un vol par XSS)
  secure: isProd, // HTTPS uniquement en production
  sameSite: 'strict' as const,
  path: '/',
}

// Sans clé (ou clé trop courte), l'admin est désactivé : on échoue fermé.
function getKey(): string | null {
  const key = process.env.CV_ADMIN_KEY
  return key && key.length >= MIN_KEY_LENGTH ? key : null
}

function hmac(key: string, data: string): Buffer {
  return createHmac('sha256', key).update(data).digest()
}

function safeEqual(a: Buffer, b: Buffer): boolean {
  return a.length === b.length && timingSafeEqual(a, b)
}

/** Vérifie la clé saisie, en temps constant. */
export function isValidKey(input: string): boolean {
  const key = getKey()
  if (!key || !input) return false
  // on compare des empreintes de taille fixe : ni la longueur ni le contenu ne fuient
  return safeEqual(hmac(key, `check:${input}`), hmac(key, `check:${key}`))
}

/** Jeton de session "expiration.signature" : ne contient jamais la clé. */
export function createSessionToken(): { value: string; expires: Date } {
  const key = getKey()
  if (!key) throw new Error('CV_ADMIN_KEY absente ou trop courte')
  const expires = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000)
  const exp = String(expires.getTime())
  const signature = hmac(key, `session:${exp}`).toString('base64url')
  return { value: `${exp}.${signature}`, expires }
}

export function isValidSessionToken(token: string | undefined): boolean {
  const key = getKey()
  if (!key || !token) return false
  const parts = token.split('.')
  if (parts.length !== 2) return false
  const [exp, signature] = parts
  if (!/^\d{1,15}$/.test(exp) || Number(exp) < Date.now()) return false
  return safeEqual(Buffer.from(signature, 'base64url'), hmac(key, `session:${exp}`))
}

/** true si la requête en cours porte un cookie admin valide. */
export async function isCvAdmin(): Promise<boolean> {
  const store = await cookies()
  return isValidSessionToken(store.get(COOKIE_NAME)?.value)
}
