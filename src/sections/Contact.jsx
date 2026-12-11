import '../styles/contact.css'
import SocialIcon from '../components/ui/SocialIcon.jsx'
import { socialLinks } from '../data/socialLinks.js'
import { useLanguage } from '../hooks/useLanguage.js'
import { translations } from '../data/translations.js'

const contactSocialLinks = socialLinks.filter(({ name }) => name !== 'Email')

function Contact() {
  const { language } = useLanguage()
  const copy = translations[language].contactSection

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <video className="contact-background" autoPlay muted loop playsInline aria-hidden="true">
        <source src="/videos/contact-background.mp4" type="video/mp4" />
      </video>
      <div className="contact-shell">
        <div className="contact-intro">
          <p className="contact-kicker">{copy.kicker}</p>
          <h2 id="contact-title">
            <span>{copy.titleFirst}</span>
            <span className="contact-title-accent">{copy.titleSecond}</span>
          </h2>
          <p className="contact-description">{copy.description}</p>
        </div>

        <div className="contact-actions">
          <a className="contact-email-link" href="mailto:rizki.maulana30255@gmail.com">
            <span>
              <span className="contact-email-label">{copy.emailLabel}</span>
              <strong>rizki.maulana30255@gmail.com</strong>
            </span>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>

          <div className="contact-socials" role="group" aria-label={copy.socialLabel}>
            {contactSocialLinks.map(({ name, href }) => (
              <a
                className="contact-social-icon"
                href={href}
                key={name}
                aria-label={name}
                target="_blank"
                rel="noopener noreferrer"
              >
                <SocialIcon name={name} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
