import { isCvAdmin } from '@/lib/cvAdmin'
import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { unlockCvAdmin } from '../actions'

export const metadata: Metadata = {
  title: 'Accès admin | Romain Viala',
  robots: { index: false, follow: false },
}

export default async function CvUnlockPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  if (await isCvAdmin()) redirect('/cv')
  const { error } = await searchParams

  return (
    <main className="flex min-h-[calc(100dvh-4rem)] items-center justify-center px-4">
      <form
        action={unlockCvAdmin}
        className="flex w-full max-w-sm flex-col gap-3 rounded-xl border border-[var(--b)] bg-[var(--s)] p-6 text-[var(--n)]"
      >
        <h1 className="text-lg font-semibold">Accès admin du CV</h1>
        <label htmlFor="key" className="text-sm text-[var(--tc)]">
          Clé d&apos;accès
        </label>
        <input
          id="key"
          name="key"
          type="password"
          required
          autoFocus
          autoComplete="current-password"
          maxLength={512}
          className="rounded-md border border-[var(--b)] bg-[var(--p)] px-3 py-2 text-[var(--n)]"
        />
        {error && (
          <p role="alert" className="text-sm text-red-500">
            Clé invalide.
          </p>
        )}
        <button
          type="submit"
          className="mt-2 cursor-pointer rounded-md bg-[var(--a)] px-4 py-2 font-semibold text-[var(--ac)]"
        >
          Déverrouiller
        </button>
      </form>
    </main>
  )
}
