import { ArrowRightIcon, ContactIcon, SignOutIcon } from '../components/Icons'
import { ContactModal } from '../components/ContactModal'
import { categories, games, providers } from '../data/homeData'
import { useState } from 'react'

export function HomePage({ onLogout, playIntro = false }) {
  const [isContactOpen, setIsContactOpen] = useState(false)

  return (
    <main className={playIntro ? 'home-page home-intro' : 'home-page'}>
      <section className="home-hero">
        <div className="home-blue-panel" />
        <header className="home-header">
          <img className="home-logo" src="/logo.png" alt="API" />
          <button className="logout-button" type="button" onClick={onLogout}>
            <SignOutIcon />
            <span>Log Out</span>
          </button>
        </header>

        <div className="hero-copy">
          <p className="eyebrow">Technology Behind Winning Platforms</p>
          <h1>
            Games &amp;
            <br />
            Providers
            <br />
            Platform<span>.</span>
          </h1>
          <p className="hero-description">
            Discover premium games, trusted providers, and scalable technology built for modern iGaming platforms.
          </p>
        </div>

        <img className="home-hero-illus" src="/illus/illus.png" alt="API gaming platform illustration" />
      </section>

      <section className="home-section categories-section">
        <div className="section-copy">
          <p className="eyebrow">Explore</p>
          <h2>Game Categories</h2>
          <p>Browse high-performing categories built for every type of player.</p>
          <button className="primary-link-button" type="button">
            Explore Categories
            <ArrowRightIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="category-grid">
          {categories.map((category, index) => (
            <article className={`category-card category-card-${index + 1}`} key={category.label}>
              <img src={category.image} alt="" aria-hidden="true" />
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{category.label}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section providers-section">
        <div className="provider-layout">
          <div className="provider-sidebar">
            <div className="section-copy">
              <p className="eyebrow">Integrate. Launch. Win.</p>
              <h2>Games &amp; Providers</h2>
              <p>Choose a provider and instantly preview its game library in one connected system.</p>
            </div>

            <div className="provider-list">
              {providers.map((provider, index) => (
                <button className={index === 0 ? 'provider-item active' : 'provider-item'} type="button" key={provider.name}>
                  <span className="provider-logo-wrap">
                    <img src={provider.image} alt={provider.name} />
                  </span>
                  <small>{provider.count}</small>
                </button>
              ))}
            </div>
          </div>

          <div className="provider-connector" aria-hidden="true">
            <span className="provider-connector-dot" />
            <svg viewBox="0 0 96 276" focusable="false">
              <path d="M24 246 H48 C62 246 70 238 70 224 V26 C70 18 78 13 94 13" />
              <path className="provider-connector-arrow" d="M80 4 L96 13 L80 22 Z" />
            </svg>
          </div>

          <div className="game-panel">
            <div className="game-panel-header">
              <strong>JDB</strong>
              <span>83 Games</span>
            </div>
            <div className="game-grid">
              {games.map((game, index) => (
                <article className="game-card" key={`${game.label}-${index}`}>
                  <div className="game-art">
                    <img src={game.image} alt={game.label} />
                  </div>
                  <strong>{game.label}</strong>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <button className="floating-contact" type="button" onClick={() => setIsContactOpen(true)} aria-label="Contact us">
        <span className="floating-contact-ring" />
        <span className="floating-contact-ring floating-contact-ring-delayed" />
        <ContactIcon />
      </button>

      {isContactOpen ? <ContactModal onClose={() => setIsContactOpen(false)} /> : null}
    </main>
  )
}
