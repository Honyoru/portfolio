import styles from './cvAts.module.css'
import { contactInfo, type CvContent, type CvLang } from './cvContent'
import type { CvTags } from './cvStorage'

interface CvAtsProps {
  t: CvContent
  lang: CvLang
  tags: CvTags
}

// Version ATS : une seule colonne, texte brut, aucune image / icône / couleur,
// pour être lue correctement par les logiciels de tri de candidatures.
const CvAts = ({ t, lang, tags }: CvAtsProps) => {
  const { phone, email, city, github, linkedin, portfolio } = contactInfo

  return (
    <article className={styles.page} id="cv">
      <header>
        <h1>Romain VIALA</h1>
        <h1>{t.jobTitle}</h1>
        <p>
          EPITECH{lang === 'fr' ? ' : ' : ': '}
          {t.rncpTitle}
        </p>
        <p>{t.lookingFor}</p>
        <p>{t.rhythm}</p>
        <p>{t.duration}</p>
        <p>{t.subtitle}</p>
        <p>{t.summary}</p>
      </header>

      <section>
        <h3>{t.headings.contact}</h3>
        <p>{phone}</p>
        <p>{email}</p>
        <p>{city}</p>
        <p>
          <a href={github.url}>{github.label}</a>
        </p>
        <p>
          <a href={linkedin.url}>{linkedin.label}</a>
        </p>
        <p>
          <a href={portfolio.url}>{portfolio.label}</a>
        </p>
      </section>

      <section>
        <h2>{t.headings.projects}</h2>
        {t.projects.map(({ title, description, contribution, contributionLabel }) => (
          <div className={styles.item} key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
            {contribution && (
              <p>
                {contributionLabel ?? t.headings.contribution}
                {lang === 'fr' ? ' : ' : ': '}
                {contribution}
              </p>
            )}
          </div>
        ))}
      </section>

      <section>
        <h2>{t.headings.experiences}</h2>
        {t.experiences.map(({ title, date, org, description }) => (
          <div className={styles.item} key={title}>
            <h3>
              {title} {date}
            </h3>
            <p>{org}</p>
            <p>{description}</p>
          </div>
        ))}
      </section>

      <section>
        <h2>{t.headings.education}</h2>
        {t.education.map(({ title, date, org }) => (
          <div className={styles.item} key={title}>
            <h3>
              {org ?? title} {date}
            </h3>
            {org && <p>{title}</p>}
          </div>
        ))}
      </section>

      <section>
        <h3>{t.headings.dev}</h3>
        <p>
          {t.headings.mastered}
          {lang === 'fr' ? ' : ' : ': '}
          {tags.masteredTags.join(', ')}
        </p>
        <p>
          {t.headings.practiced}
          {lang === 'fr' ? ' : ' : ': '}
          {tags.practicedTags.join(', ')}
        </p>
      </section>

      <section>
        <h3>{t.headings.systems}</h3>
        <p>{tags.systemTags.join(', ')}</p>
      </section>

      <section>
        <h3>{t.headings.esport}</h3>
        <p>{t.esport.text}</p>
        <p>{t.esport.coaching}</p>
        <p>
          {t.esport.profile.label} <a href={t.esport.profile.url}>{t.esport.profile.url}</a>
        </p>
        <ul>
          {t.esport.stats.map(({ value, label, detail, href }) => (
            <li key={value}>
              {[value, label].filter(Boolean).join(' ')}
              {detail && ` (${detail})`}
              {href && (
                <>
                  {' : '}
                  <a href={href}>{href}</a>
                </>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3>{t.headings.softSkills}</h3>
        <ul>
          {t.softSkills.map(({ label, proof }) => (
            <li key={label}>{proof ? `${label} (${proof})` : label}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3>{t.headings.languages}</h3>
        <p>{t.languages.join(', ')}</p>
      </section>
    </article>
  )
}

export default CvAts
