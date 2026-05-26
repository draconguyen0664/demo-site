import { ChevronRightIcon, CloseIcon, MailIcon, TelegramIcon } from './Icons'

export function ContactModal({ onClose }) {
  return (
    <div className="contact-modal-backdrop" role="presentation">
      <section className="contact-modal" role="dialog" aria-modal="true" aria-labelledby="contact-title">
        <div className="contact-modal-blue" />
        <img className="contact-modal-pattern" src="/pattern/line connection.png" alt="" aria-hidden="true" />
        <button className="contact-modal-close" type="button" onClick={onClose} aria-label="Close contact popup">
          <CloseIcon />
        </button>

        <div className="contact-modal-left">
          <div className="contact-modal-heading">
            <h2 id="contact-title">
              Contact Us<span>.</span>
            </h2>
            <p>We're here to help! Reach out to us through your preferred channel.</p>
          </div>

          <div className="contact-info-block">
            <h3>Contact Information</h3>
            <a className="contact-info-card" href="https://t.me/" target="_blank" rel="noreferrer">
              <span className="contact-info-icon telegram">
                <TelegramIcon />
              </span>
              <span>
                <strong>[Sample Telegram ID]</strong>
                <small>Message us on Telegram for quick support.</small>
              </span>
              <ChevronRightIcon />
            </a>
            <a className="contact-info-card" href="mailto:support@example.com">
              <span className="contact-info-icon mail">✉️</span>
              <span>
                <strong>[Sample Support Email]</strong>
                <small>We'll respond to your email as soon as possible.</small>
              </span>
              <ChevronRightIcon />
            </a>
          </div>

          <img className="contact-modal-illus" src="/illus/illus2.png" alt="" aria-hidden="true" />
        </div>

        <form className="contact-message-form">
          <h3>Send Us a Message</h3>
          <textarea placeholder="Your message" aria-label="Your message" />
          <label className="contact-email-field">
            <MailIcon />
            <input type="email" placeholder="Your Email Address (for response)" aria-label="Your Email Address for response" />
          </label>
          <button type="submit">Send</button>
        </form>
      </section>
    </div>
  )
}
