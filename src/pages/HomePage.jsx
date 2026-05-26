import { ArrowRightIcon, ContactIcon, SignOutIcon } from '../components/Icons'
import { ContactModal } from '../components/ContactModal'
import { categories, gamesByProvider, providers } from '../data/homeData'
import { useEffect, useRef, useState } from 'react'

export function HomePage({ onLogout, playIntro = false }) {
  const [isContactOpen, setIsContactOpen] = useState(false)
  const [selectedProviderIndex, setSelectedProviderIndex] = useState(0)
  const [connectorGeometry, setConnectorGeometry] = useState({
    top: 300,
    height: 276,
    dotY: 246,
    targetY: 13,
    path: 'M24 246 H48 C62 246 70 238 70 224 V26 C70 18 78 13 94 13',
  })
  const providerLayoutRef = useRef(null)
  const gamePanelRef = useRef(null)
  const providerItemRefs = useRef([])
  const selectedProvider = providers[selectedProviderIndex]
  const selectedGames = gamesByProvider[selectedProvider.name] || []

  useEffect(() => {
    const updateConnectorPosition = () => {
      const layout = providerLayoutRef.current
      const gamePanel = gamePanelRef.current
      const item = providerItemRefs.current[selectedProviderIndex]

      if (!layout || !gamePanel || !item) {
        return
      }

      const layoutRect = layout.getBoundingClientRect()
      const gamePanelRect = gamePanel.getBoundingClientRect()
      const itemRect = item.getBoundingClientRect()
      const itemCenter = itemRect.top - layoutRect.top + itemRect.height / 2
      const gameTop = gamePanelRect.top - layoutRect.top + 28
      const gameBottom = gamePanelRect.bottom - layoutRect.top - 28
      const targetCenter = Math.min(Math.max(itemCenter, gameTop), gameBottom)
      const top = Math.min(itemCenter, targetCenter) - 22
      const height = Math.abs(itemCenter - targetCenter) + 44
      const dotY = itemCenter - top
      const targetY = targetCenter - top
      const verticalDistance = Math.abs(targetY - dotY)
      let path = `M24 ${dotY} H94`

      if (verticalDistance > 18) {
        const direction = targetY > dotY ? 1 : -1
        const dotBendY = dotY + direction * 22
        const targetBendY = targetY - direction * 26
        const targetCurveY = targetY - direction * 12
        path = `M24 ${dotY} H48 C62 ${dotY} 70 ${dotY} 70 ${dotBendY} V${targetBendY} C70 ${targetCurveY} 78 ${targetY} 94 ${targetY}`
      }

      setConnectorGeometry({ top, height, dotY, targetY, path })
    }

    updateConnectorPosition()
    window.addEventListener('resize', updateConnectorPosition)

    return () => window.removeEventListener('resize', updateConnectorPosition)
  }, [selectedProviderIndex, selectedGames.length])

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
        <div className="provider-layout" ref={providerLayoutRef}>
          <div className="provider-sidebar">
            <div className="section-copy">
              <p className="eyebrow">Integrate. Launch. Win.</p>
              <h2>Games &amp; Providers</h2>
              <p>Choose a provider and instantly preview its game library in one connected system.</p>
            </div>

            <div className="provider-list">
              {providers.map((provider, index) => (
                <button
                  className={index === selectedProviderIndex ? 'provider-item active' : 'provider-item'}
                  type="button"
                  key={provider.name}
                  onClick={() => setSelectedProviderIndex(index)}
                  aria-pressed={index === selectedProviderIndex}
                  ref={(node) => {
                    providerItemRefs.current[index] = node
                  }}
                >
                  <span className="provider-logo-wrap">
                    <img src={provider.image} alt={provider.name} />
                  </span>
                  <small>{provider.count}</small>
                </button>
              ))}
            </div>
          </div>

          <div
            className="provider-connector"
            style={{ top: `${connectorGeometry.top}px`, height: `${connectorGeometry.height}px` }}
            aria-hidden="true"
          >
            <svg viewBox={`0 0 96 ${connectorGeometry.height}`} focusable="false">
              <circle className="provider-connector-dot" cx="24" cy={connectorGeometry.dotY} r="7" />
              <path
                id="provider-connector-route"
                d={connectorGeometry.path}
              />
              <circle className="provider-spark" r="5">
                <animateMotion dur="2.8s" repeatCount="indefinite" rotate="auto">
                  <mpath href="#provider-connector-route" />
                </animateMotion>
              </circle>
              <path
                className="provider-connector-arrow"
                d={`M80 ${connectorGeometry.targetY - 9} L96 ${connectorGeometry.targetY} L80 ${connectorGeometry.targetY + 9} Z`}
              />
            </svg>
          </div>

          <div className="game-panel" ref={gamePanelRef}>
            <div className="game-panel-header">
              <strong>{selectedProvider.name}</strong>
              <span>{selectedProvider.count}</span>
            </div>
            <div className="game-grid">
              {selectedGames.map((game, index) => (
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
