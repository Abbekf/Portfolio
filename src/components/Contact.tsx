import { useTranslation } from 'react-i18next'
export default function Contact() {
  const { t } = useTranslation()
  return (
    <section
      id="contact"
      className="contact section"
      aria-labelledby="contact-title"
    >
      <div>
        <span className="eyebrow">{t('contact.eyebrow')}</span>
        <h2 id="contact-title">
          {t('contact.title')}
          <br />
          {t('contact.together')}
        </h2>
        <p>
          {t('contact.opportunity')}
          <br className="desktop-break" /> {t('contact.detail')}
        </p>
      </div>
      <div className="contact-links">
        <a
          href="https://www.linkedin.com/in/albin-kalatzis-forsberg-459070177"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="contact-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" focusable="false">
              <path d="M5.37 24H.4V7.98h4.97V24ZM2.88 5.79a2.88 2.88 0 1 1 0-5.76 2.88 2.88 0 0 1 0 5.76ZM24 24h-4.97v-7.8c0-1.86-.04-4.25-2.59-4.25-2.59 0-2.99 2.02-2.99 4.12V24H8.48V7.98h4.77v2.19h.07c.66-1.26 2.29-2.59 4.71-2.59 5.04 0 5.97 3.32 5.97 7.63V24Z" />
            </svg>
          </span>
          <div>
            <small>{t('contact.linkedin')}</small>
            <strong>Albin Kalatzis Forsberg</strong>
          </div>
        </a>
        <a href="mailto:albin.kforsberg@gmail.com">
          <span className="contact-icon">✉</span>
          <div>
            <small>{t('contact.email')}</small>
            <strong>albin.kforsberg@gmail.com</strong>
          </div>
          <span aria-hidden="true">↗</span>
        </a>
        <a
          href="https://github.com/Abbekf"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="contact-icon">⌘</span>
          <div>
            <small>{t('contact.code')}</small>
            <strong>github.com/Abbekf</strong>
          </div>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  )
}
