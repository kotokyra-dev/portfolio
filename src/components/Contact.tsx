import { useLanguage } from '../i18n/context'
import { trackEvent } from '../lib/analytics'
import { ContactForm } from './ContactForm'
import { socialIcons } from './iconMaps'
import { ArrowUpRightIcon, MailIcon } from './icons'
import { Reveal } from './Reveal'

export function Contact() {
  const { content } = useLanguage()
  const { profile, socials, ui } = content

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal className="contact__panel">
          <div className="contact__copy">
            <span className="eyebrow">{ui.contactEyebrow}</span>
            <h2 className="contact__title">{ui.contactTitle}</h2>
            <p className="contact__lead">{ui.contactLead}</p>

            <div className="contact__actions">
              <a className="btn btn--primary" href={`mailto:${profile.email}`}>
                <MailIcon />
                {profile.email}
              </a>
              <a
                className="btn btn--ghost"
                href={profile.telegram}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent('telegram_click', { place: 'contact' })}
              >
                {ui.telegramCta}
                <ArrowUpRightIcon />
              </a>
            </div>

            <ul className="socials" aria-label={ui.socialsLabel}>
              {socials.map((social) => {
                const Icon = socialIcons[social.icon]
                return (
                  <li key={social.label}>
                    <a
                      className="social-link"
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      title={social.label}
                    >
                      <Icon />
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="contact__form-col">
            <p className="contact__or">{ui.formOr}</p>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
