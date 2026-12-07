// Brouillon et templates du CV, stockés dans le navigateur de l'admin (localStorage).
// Rien n'est envoyé au serveur : le CV public reste celui de cvContent.ts.
import { masteredTags, practicedTags, systemTags, type CvLang } from './cvContent'

export interface CvTags {
  masteredTags: string[]
  practicedTags: string[]
  systemTags: string[]
  // accroche personnalisée par langue (absente = accroche par défaut)
  summaries: Partial<Record<CvLang, string>>
}

export type TagGroup = 'masteredTags' | 'practicedTags' | 'systemTags'

export const MAX_SUMMARY_LENGTH = 800

export interface CvTemplate extends CvTags {
  name: string
  savedAt: string
}

export const MAX_TAG_LENGTH = 24
const MAX_TAGS = 40
const MAX_TEMPLATES = 50
const MAX_NAME_LENGTH = 40

const DRAFT_KEY = 'cv-admin:draft'
const TEMPLATES_KEY = 'cv-admin:templates'

export const defaultTags: CvTags = {
  masteredTags: [...masteredTags],
  practicedTags: [...practicedTags],
  systemTags: [...systemTags],
  summaries: {},
}

export const pickTags = ({
  masteredTags,
  practicedTags,
  systemTags,
  summaries,
}: CvTags): CvTags => ({
  masteredTags,
  practicedTags,
  systemTags,
  summaries,
})

export const cleanSummary = (value: string) =>
  value.trim().replace(/\s+/g, ' ').slice(0, MAX_SUMMARY_LENGTH)

// les anciens brouillons n'ont pas d'accroche : on accepte l'absence
function sanitizeSummaries(value: unknown): Partial<Record<CvLang, string>> {
  if (!value || typeof value !== 'object') return {}
  const result: Partial<Record<CvLang, string>> = {}
  for (const lang of ['fr', 'en'] as const) {
    const text = (value as Record<string, unknown>)[lang]
    if (typeof text === 'string' && cleanSummary(text)) result[lang] = cleanSummary(text)
  }
  return result
}

export const cleanTag = (value: string) => value.trim().replace(/\s+/g, ' ').slice(0, MAX_TAG_LENGTH)

function sanitizeTagList(value: unknown): string[] | null {
  if (!Array.isArray(value)) return null
  const tags = value
    .filter((tag): tag is string => typeof tag === 'string')
    .map(cleanTag)
    .filter(Boolean)
  return [...new Set(tags)].slice(0, MAX_TAGS)
}

export function sanitizeCvTags(value: unknown): CvTags | null {
  if (!value || typeof value !== 'object') return null
  const { masteredTags, practicedTags, systemTags, summaries } = value as Record<string, unknown>
  const mastered = sanitizeTagList(masteredTags)
  const practiced = sanitizeTagList(practicedTags)
  const systems = sanitizeTagList(systemTags)
  return mastered && practiced && systems
    ? {
        masteredTags: mastered,
        practicedTags: practiced,
        systemTags: systems,
        summaries: sanitizeSummaries(summaries),
      }
    : null
}

export function sanitizeTemplates(value: unknown): CvTemplate[] {
  if (!Array.isArray(value)) return []
  return value
    .map((item): CvTemplate | null => {
      const tags = sanitizeCvTags(item)
      const name = typeof item?.name === 'string' ? item.name.trim().slice(0, MAX_NAME_LENGTH) : ''
      if (!tags || !name) return null
      const savedAt = typeof item.savedAt === 'string' ? item.savedAt : new Date().toISOString()
      return { name, savedAt, ...tags }
    })
    .filter((item): item is CvTemplate => item !== null)
    .slice(0, MAX_TEMPLATES)
}

export const cleanTemplateName = (value: string) => value.trim().slice(0, MAX_NAME_LENGTH)

function read(key: string): unknown {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function write(key: string, value: unknown) {
  try {
    if (value === null) window.localStorage.removeItem(key)
    else window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // stockage plein ou désactivé : on ignore
  }
}

export const loadDraft = () => sanitizeCvTags(read(DRAFT_KEY))
export const saveDraft = (tags: CvTags | null) => write(DRAFT_KEY, tags)
export const loadTemplates = () => sanitizeTemplates(read(TEMPLATES_KEY))
export const saveTemplates = (templates: CvTemplate[]) => write(TEMPLATES_KEY, templates)
