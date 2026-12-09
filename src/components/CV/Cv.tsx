'use client'

import { GithubIcon, LinkedIn } from '@/utils/icons'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLang } from '@/i18n/LanguageProvider'
import CvAts from './CvAts'
import PrintButton from './PrintButton'
import VersionSwitch from './VersionSwitch'
import styles from './cv.module.css'
import { contactInfo, cvContent, type CvVersion } from './cvContent'
import { defaultTags, loadDraft, saveDraft, type CvTags } from './cvStorage'

// chargé à part : le code du panneau n'est téléchargé que par l'admin
const CvAdminPanel = dynamic(() => import('./CvAdminPanel'))

const { github, linkedin, portfolio } = contactInfo

const OVERFLOW_NOTICE = "Plus de place sur la page A4 : l'ajout a été annulé."

// la page A4 a une hauteur fixe et masque ce qui dépasse : on compare au contenu réel
const isOverflowing = (page: HTMLElement) =>
  page.scrollHeight > page.clientHeight + 1 || page.scrollWidth > page.clientWidth + 1

interface CvProps {
  isAdmin?: boolean
}

const Cv = ({ isAdmin = false }: CvProps) => {
  // the CV follows the site language (switch in the navbar)
  const { lang, setLang } = useLang()
  const [version, setVersion] = useState<CvVersion>('design')
  const content = cvContent[lang]

  const pageRef = useRef<HTMLDivElement>(null)
  const [tags, setTagsState] = useState<CvTags>(defaultTags)
  // accroche personnalisée (admin) ou accroche par défaut
  const t = { ...content, summary: tags.summaries[lang] ?? content.summary }
  const previousTags = useRef<CvTags | null>(null)
  const [overflow, setOverflow] = useState(false)
  const wasOverflowing = useRef(false)
  const [notice, setNotice] = useState<string | null>(null)

  // toute modification garde l'état précédent pour pouvoir l'annuler si la page déborde
  const changeTags = useCallback((next: CvTags) => {
    setNotice(null)
    setTagsState((current) => {
      previousTags.current = current
      return next
    })
  }, [])

  // Lit ?lang=en et ?version=ats dans l'URL pour pouvoir partager un lien direct
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const langParam = params.get('lang')
    // a shared ?lang= link sets the site language
    if (langParam === 'en' || langParam === 'fr') setLang(langParam)
    if (params.get('version') === 'ats') setVersion('ats')
  }, [setLang])

  // l'admin retrouve son brouillon ; les visiteurs voient toujours le CV par défaut
  useEffect(() => {
    if (!isAdmin) return
    const draft = loadDraft()
    if (draft) changeTags(draft)
  }, [isAdmin, changeTags])

  useEffect(() => {
    if (isAdmin) saveDraft(tags)
  }, [isAdmin, tags])

  // Garantit le format A4 : après chaque rendu, on mesure. Si une modification fait
  // déborder la page, elle est annulée ; sinon on signale un éventuel débordement
  // (par ex. après un changement de langue).
  const checkOverflow = useCallback(() => {
    const page = pageRef.current
    const over = page !== null && isOverflowing(page)
    const previous = previousTags.current
    previousTags.current = null
    // on n'annule que si c'est cette modification qui a créé le débordement
    if (over && previous && !wasOverflowing.current) {
      setTagsState(previous)
      setNotice(OVERFLOW_NOTICE)
      return
    }
    wasOverflowing.current = over
    setOverflow(over)
  }, [])

  useLayoutEffect(checkOverflow, [checkOverflow, tags, lang, version])

  // les polices peuvent arriver après le premier rendu et changer les dimensions
  useEffect(() => {
    document.fonts?.ready.then(checkOverflow)
  }, [checkOverflow])

  const setParam = (key: string, value: string | null) => {
    const url = new URL(window.location.href)
    if (value === null) url.searchParams.delete(key)
    else url.searchParams.set(key, value)
    window.history.replaceState(null, '', url)
  }

  const changeVersion = (next: CvVersion) => {
    setVersion(next)
    setParam('version', next === 'design' ? null : next)
  }

  return (
    <div lang={lang} className={styles.cv}>
      <div className={styles.toolbar}>
        <VersionSwitch lang={lang} version={version} onChange={changeVersion} />
        <PrintButton className={styles.download} />
      </div>

      {isAdmin && (
        <CvAdminPanel
          tags={tags}
          onChange={changeTags}
          editable={version === 'design'}
          notice={notice}
          overflow={overflow}
          lang={lang}
          defaultSummary={content.summary}
        />
      )}

      {version === 'ats' ? (
        <CvAts t={t} lang={lang} tags={tags} />
      ) : (
        <div className={styles.page} id="cv" ref={pageRef}>
          {/* ============ BARRE LATÉRALE ============ */}
          <aside className={styles.side}>
            <div className={styles.photo}>
              <Image
                src="/images/photo_cv_420px.png"
                alt="Romain Viala"
                fill
                priority
                sizes="200px"
              />
            </div>

            <div className={styles.name}>
              <h1>
                <span>Romain</span>
                <span>VIALA</span>
              </h1>
              <p>{t.lookingFor}</p>
              <p className={styles.rhythm}>{t.rhythm}</p>
              <p className={styles.rhythm}>{t.duration}</p>
            </div>

            <section className={styles.contact}>
              <h2>{t.headings.contact}</h2>
              <ul>
                <li>{contactInfo.phone}</li>
                <li>{contactInfo.email}</li>
                <li>{contactInfo.city}</li>
                <li>
                  <a href={github.url}>{github.label}</a>
                </li>
                <li>
                  <a href={linkedin.url}>{linkedin.label}</a>
                </li>
                <li>
                  <a href={portfolio.url}>{portfolio.label}/</a>
                </li>
                <li>
                  {t.esport.profile.label}{' '}
                  <a href={t.esport.profile.url} target="_blank" rel="noopener noreferrer">
                    {t.esport.profile.text}
                  </a>
                </li>
              </ul>
              <div className={styles.qrs}>
                <div className={styles.qr}>
                  <Image
                    className={styles.code}
                    src="/images/cv/qr-github.svg"
                    alt="QR GitHub"
                    width={330}
                    height={330}
                  />
                  <span className={`${styles.mark} ${styles.round}`}>
                    <GithubIcon aria-label="GitHub" />
                  </span>
                </div>
                <div className={styles.qr}>
                  <Image
                    className={styles.code}
                    src="/images/cv/qr-linkedin.svg"
                    alt="QR LinkedIn"
                    width={410}
                    height={410}
                  />
                  <span className={styles.mark}>
                    <LinkedIn />
                  </span>
                </div>
              </div>
            </section>

            <section>
              <h2>{t.headings.dev}</h2>
              <h3 className={styles.tagLabel}>{t.headings.mastered}</h3>
              <div className={styles.tags}>
                {tags.masteredTags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <h3 className={styles.tagLabel}>{t.headings.practiced}</h3>
              <div className={styles.tags}>
                {tags.practicedTags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </section>

            <section>
              <h2>{t.headings.systems}</h2>
              <div className={styles.tags}>
                {tags.systemTags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </section>

            <section className={styles.quality}>
              <h2>{t.headings.softSkills}</h2>
              <ul>
                {t.softSkills.map(({ label, proof }) => (
                  <li key={label}>
                    {label}
                    {proof && <span className={styles.proof}> ({proof})</span>}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2>{t.headings.languages}</h2>
              <ul>
                {t.languages.map((language) => (
                  <li key={language}>{language}</li>
                ))}
              </ul>
            </section>
          </aside>

          {/* ============ CONTENU ============ */}
          <div className={styles.main}>
            <header>
              <div className={styles.kicker}>
                Epitech <span>· {t.rncpTitle}</span>
              </div>
              <h1>{t.jobTitle}</h1>
              <div className={styles.subtitle}>{t.subtitle}</div>
            </header>

            <div className={styles.banner}>{t.summary}</div>

            <section>
              <h2>{t.headings.projects}</h2>
              <div className={styles.projects}>
                {t.projects.map(({ title, description, contribution, contributionLabel }) => (
                  <div className={styles.proj} key={title}>
                    <b>{title}</b>
                    <p>{description}</p>
                    {contribution && (
                      <p className={styles.contribution}>
                        <strong>{contributionLabel ?? t.headings.contribution} :</strong>{' '}
                        {contribution}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2>{t.headings.esport}</h2>
              <div className={styles.esport}>
                <div className={styles.esportText}>
                  <p>{t.esport.text}</p>
                  <p>{t.esport.coaching}</p>
                </div>
                <div className={styles.stats}>
                  {t.esport.stats.map(({ value, label, detail, href }) => {
                    const content = (
                      <>
                        <b>{value}</b>
                        {label && <span>{label}</span>}
                        {detail && <small>{detail}</small>}
                      </>
                    )
                    return href ? (
                      <a className={styles.stat} key={value} href={href} target="_blank" rel="noopener noreferrer">
                        {content}
                      </a>
                    ) : (
                      <div className={styles.stat} key={value}>
                        {content}
                      </div>
                    )
                  })}
                </div>
              </div>
            </section>

            <section>
              <h2>{t.headings.experiences}</h2>
              {t.experiences.map(({ title, date, org, description }) => (
                <div className={styles.item} key={title}>
                  <div className={styles.row}>
                    <h3>{title}</h3>
                    <span className={styles.date}>{date}</span>
                  </div>
                  <div className={styles.org}>{org}</div>
                  <p className={styles.expText}>{description}</p>
                </div>
              ))}
            </section>

            <section>
              <h2>{t.headings.education}</h2>
              {/* l'école (org) passe au-dessus, en titre ; le diplôme en dessous */}
              {t.education.map(({ title, date, org }) => (
                <div className={styles.item} key={title}>
                  <div className={styles.row}>
                    <h3>{org ?? title}</h3>
                    <span className={styles.date}>{date}</span>
                  </div>
                  {org && <div className={styles.org}>{title}</div>}
                </div>
              ))}
            </section>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cv
