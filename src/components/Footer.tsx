import { useState, type FormEvent } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, ChevronDown } from "lucide-react"
import { contactEmail } from "../utils/contact"
import "./Footer.css"

const copyrightYear = new Date().getFullYear()

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Shop all", to: "/shop" },
  { label: "New arrivals", to: "/shop#shirts" },
  { label: "Our story", to: "/#about" },
]

const supportLinks = [
  { label: "FAQs", href: `mailto:${contactEmail}?subject=Frequently%20asked%20questions` },
  { label: "Shipping & returns", href: `mailto:${contactEmail}?subject=Shipping%20and%20returns` },
  { label: "Contact us", href: `mailto:${contactEmail}` },
]

function Footer() {
  const [signupMessage, setSignupMessage] = useState("")

  function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSignupMessage("Thanks for your interest! Newsletter sign-up is coming soon.")
  }

  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div className="site-footer__brand">
          <Link className="site-footer__wordmark" to="/" aria-label="Velora home">
            velora<span>.</span>
          </Link>
          <p className="site-footer__description">
            Thoughtful essentials for the way you move through the world.
            Find your everyday, made a little more special.
          </p>
          <nav className="site-footer__socials" aria-label="Follow Velora">
            <a href="https://www.instagram.com/" aria-label="Instagram" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href="https://www.facebook.com/" aria-label="Facebook" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4Z" />
              </svg>
            </a>
            <a href="https://www.youtube.com/" aria-label="YouTube" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2a31 31 0 0 0-.5 4.8 31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15.4V8.6l6 3.4-6 3.4Z" />
              </svg>
            </a>
          </nav>
        </div>

        <div className="site-footer__links">
          <details className="site-footer__section" open>
            <summary>
              <span>Explore</span>
              <ChevronDown className="site-footer__chevron" size={16} aria-hidden="true" />
            </summary>
            <ul>
              {quickLinks.map(({ label, to }) => (
                <li key={label}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </details>

          <details className="site-footer__section" open>
            <summary>
              <span>Here to help</span>
              <ChevronDown className="site-footer__chevron" size={16} aria-hidden="true" />
            </summary>
            <ul>
              {supportLinks.map(({ label, href }) => (
                <li key={label}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </details>

          <section className="site-footer__newsletter" aria-labelledby="footer-newsletter-title">
            <h2 id="footer-newsletter-title">A little note from us</h2>
            <p>New things, considered stories, and a thoughtful hello. No noise.</p>
            <form className="site-footer__form" onSubmit={handleSubscribe}>
              <label className="site-footer__sr-only" htmlFor="footer-email">
                Your email address
              </label>
              <input
                id="footer-email"
                name="email"
                type="email"
                placeholder="Your email address"
                autoComplete="email"
                required
              />
              <button type="submit" aria-label="Sign up for the newsletter">
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </form>
            <p className="site-footer__form-message" aria-live="polite">
              {signupMessage}
            </p>
          </section>
        </div>
      </div>

      <div className="site-footer__bottom">
        <p>© {copyrightYear} Velora. Made for everyday living.</p>
        <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
        <a
          className="site-footer__back-to-top"
          href="#top"
          onClick={(event) => {
            event.preventDefault()
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
            })
          }}
        >
          Back to top <ArrowRight size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}

export default Footer
