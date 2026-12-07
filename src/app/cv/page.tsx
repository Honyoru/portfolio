import Cv from '@/components/CV/Cv'
import { isCvAdmin } from '@/lib/cvAdmin'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'CV | Romain Viala',
  description: "CV Romain Viala",
  alternates: {
    canonical: '/cv',
  },
}

export default async function CvPage() {
  // vérifié côté serveur : le panneau d'options n'est rendu que pour l'admin
  const isAdmin = await isCvAdmin()

  return (
    <main>
      <Cv isAdmin={isAdmin} />
    </main>
  )
}
