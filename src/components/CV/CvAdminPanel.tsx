'use client'

import { lockCvAdmin } from '@/app/cv/actions'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import styles from './cv.module.css'
import type { CvLang } from './cvContent'
import {
  MAX_SUMMARY_LENGTH,
  MAX_TAG_LENGTH,
  cleanSummary,
  cleanTag,
  cleanTemplateName,
  defaultTags,
  loadTemplates,
  pickTags,
  sanitizeTemplates,
  saveTemplates,
  type CvTags,
  type CvTemplate,
  type TagGroup,
} from './cvStorage'

interface CvAdminPanelProps {
  tags: CvTags
  onChange: (next: CvTags) => void
  editable: boolean
  notice: string | null
  overflow: boolean
  lang: CvLang
  defaultSummary: string
}

const groups: { key: TagGroup; label: string }[] = [
  { key: 'masteredTags', label: 'Bonne maîtrise' },
  { key: 'practicedTags', label: 'Utilisés en projet' },
  { key: 'systemTags', label: 'Systèmes' },
]

const CvAdminPanel = ({
  tags,
  onChange,
  editable,
  notice,
  overflow,
  lang,
  defaultSummary,
}: CvAdminPanelProps) => {
  const [templates, setTemplates] = useState<CvTemplate[]>([])
  const currentSummary = tags.summaries[lang] ?? defaultSummary
  const [summaryDraft, setSummaryDraft] = useState(currentSummary)

  // resynchronise le champ quand l'accroche change (langue, template, annulation…)
  useEffect(() => setSummaryDraft(currentSummary), [currentSummary])

  const setSummary = (text: string | null) => {
    const summaries = { ...tags.summaries }
    const clean = text === null ? '' : cleanSummary(text)
    if (!clean || clean === defaultSummary) delete summaries[lang]
    else summaries[lang] = clean
    onChange({ ...tags, summaries })
  }

  const [templateName, setTemplateName] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const importRef = useRef<HTMLInputElement>(null)

  useEffect(() => setTemplates(loadTemplates()), [])

  const updateTemplates = (next: CvTemplate[]) => {
    setTemplates(next)
    saveTemplates(next)
  }

  const addTag = (group: TagGroup, event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const input = event.currentTarget.elements.namedItem('tag') as HTMLInputElement
    const tag = cleanTag(input.value)
    if (!tag) return
    if (tags[group].some((t) => t.toLowerCase() === tag.toLowerCase())) {
      setMessage(`« ${tag} » est déjà présent.`)
      return
    }
    setMessage(null)
    onChange({ ...tags, [group]: [...tags[group], tag] })
    input.value = ''
  }

  const removeTag = (group: TagGroup, tag: string) =>
    onChange({ ...tags, [group]: tags[group].filter((t) => t !== tag) })

  const moveTag = (group: TagGroup, index: number, delta: -1 | 1) => {
    const list = [...tags[group]]
    const target = index + delta
    if (target < 0 || target >= list.length) return
    ;[list[index], list[target]] = [list[target], list[index]]
    onChange({ ...tags, [group]: list })
  }

  const saveTemplate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const name = cleanTemplateName(templateName)
    if (!name) return
    const template: CvTemplate = { name, savedAt: new Date().toISOString(), ...pickTags(tags) }
    const existing = templates.findIndex((t) => t.name === name)
    const next =
      existing === -1
        ? [...templates, template]
        : templates.map((t, i) => (i === existing ? template : t))
    updateTemplates(next)
    setTemplateName('')
    setMessage(existing === -1 ? `Template « ${name} » enregistré.` : `Template « ${name} » mis à jour.`)
  }

  const deleteTemplate = (name: string) => {
    updateTemplates(templates.filter((t) => t.name !== name))
    setMessage(`Template « ${name} » supprimé.`)
  }

  const exportTemplates = () => {
    const blob = new Blob([JSON.stringify(templates, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'cv-templates.json'
    link.click()
    URL.revokeObjectURL(url)
  }

  const importTemplates = async (file: File | undefined) => {
    if (!file) return
    try {
      const imported = sanitizeTemplates(JSON.parse(await file.text()))
      const byName = new Map(templates.map((t) => [t.name, t]))
      imported.forEach((t) => byName.set(t.name, t))
      updateTemplates([...byName.values()])
      setMessage(`${imported.length} template(s) importé(s).`)
    } catch {
      setMessage('Fichier invalide.')
    } finally {
      if (importRef.current) importRef.current.value = ''
    }
  }

  return (
    <section className={styles.admin} aria-label="Options du CV">
      <div className={styles.adminHeader}>
        <h2>Options du CV</h2>
        <form action={lockCvAdmin}>
          <button type="submit" className={styles.adminGhost}>
            Se déconnecter
          </button>
        </form>
      </div>

      <p className={styles.adminHint}>
        Les modifications sont enregistrées dans ce navigateur uniquement. Le CV public ne change pas.
      </p>

      {!editable && (
        <p className={styles.adminHint}>Passe en version « Design » pour modifier le CV.</p>
      )}
      {overflow && (
        <p className={styles.adminWarn} role="alert">
          ⚠ Le contenu dépasse de la page A4 : retire des éléments avant d&apos;exporter.
        </p>
      )}
      {notice && (
        <p className={styles.adminWarn} role="alert">
          {notice}
        </p>
      )}
      {message && <p className={styles.adminHint}>{message}</p>}

      <fieldset disabled={!editable} className={styles.adminGroups}>
        {groups.map(({ key, label }) => (
          <div key={key} className={styles.adminGroup}>
            <h3>{label}</h3>
            <ul className={styles.adminTags}>
              {tags[key].map((tag, i) => (
                <li key={tag}>
                  <button
                    type="button"
                    title="Déplacer à gauche"
                    onClick={() => moveTag(key, i, -1)}
                    disabled={i === 0}
                  >
                    ‹
                  </button>
                  <span>{tag}</span>
                  <button
                    type="button"
                    title="Déplacer à droite"
                    onClick={() => moveTag(key, i, 1)}
                    disabled={i === tags[key].length - 1}
                  >
                    ›
                  </button>
                  <button type="button" title={`Supprimer ${tag}`} onClick={() => removeTag(key, tag)}>
                    ✕
                  </button>
                </li>
              ))}
            </ul>
            <form className={styles.adminRow} onSubmit={(e) => addTag(key, e)}>
              <input
                name="tag"
                placeholder="Ajouter…"
                maxLength={MAX_TAG_LENGTH}
                aria-label={`Ajouter dans ${label}`}
              />
              <button type="submit">Ajouter</button>
            </form>
          </div>
        ))}
      </fieldset>

      <fieldset disabled={!editable} className={styles.adminGroup}>
        <h3>Accroche ({lang === 'fr' ? 'français' : 'anglais'})</h3>
        <textarea
          className={styles.adminSummary}
          value={summaryDraft}
          onChange={(e) => setSummaryDraft(e.target.value)}
          maxLength={MAX_SUMMARY_LENGTH}
          rows={4}
          aria-label="Accroche"
        />
        <div className={styles.adminRow}>
          <button
            type="button"
            onClick={() => setSummary(summaryDraft)}
            disabled={cleanSummary(summaryDraft) === currentSummary}
          >
            Appliquer
          </button>
          <button
            type="button"
            onClick={() => setSummary(null)}
            disabled={tags.summaries[lang] === undefined}
          >
            Accroche par défaut
          </button>
        </div>
      </fieldset>

      <div className={styles.adminGroup}>
        <h3>Templates</h3>
        <form className={styles.adminRow} onSubmit={saveTemplate}>
          <input
            value={templateName}
            onChange={(e) => setTemplateName(e.target.value)}
            placeholder="Nom du template (ex. Alternance web)"
            maxLength={40}
            aria-label="Nom du template"
          />
          <button type="submit">Enregistrer</button>
        </form>

        {templates.length > 0 && (
          <ul className={styles.adminTemplates}>
            {templates.map((template) => (
              <li key={template.name}>
                <span>{template.name}</span>
                <button
                  type="button"
                  disabled={!editable}
                  onClick={() => onChange(pickTags(template))}
                >
                  Charger
                </button>
                <button type="button" onClick={() => deleteTemplate(template.name)}>
                  Supprimer
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className={styles.adminRow}>
          <button type="button" disabled={!editable} onClick={() => onChange(defaultTags)}>
            Revenir au CV par défaut
          </button>
          <button type="button" onClick={exportTemplates} disabled={templates.length === 0}>
            Exporter (JSON)
          </button>
          <button type="button" onClick={() => importRef.current?.click()}>
            Importer (JSON)
          </button>
          <input
            ref={importRef}
            type="file"
            accept="application/json"
            hidden
            onChange={(e) => importTemplates(e.target.files?.[0])}
          />
        </div>
      </div>
    </section>
  )
}

export default CvAdminPanel
