const unlockFrames = [
  '/anim/anim 1.png',
  '/anim/anim 2.png',
  '/anim/anim3.png',
  '/anim/anim4.png',
]

export function UnlockTransition() {
  return (
    <main className="unlock-transition" aria-label="Unlocking API platform">
      <div className="unlock-blue-panel" />
      <div className="unlock-frame-stage">
        {unlockFrames.map((src, index) => (
          <img
            className={`unlock-frame unlock-frame-${index + 1}`}
            src={src}
            alt=""
            aria-hidden="true"
            key={src}
          />
        ))}
        <img className="unlock-deep-frame" src="/anim/anim5.png" alt="" aria-hidden="true" />
      </div>
      <div className="unlock-vignette" />
      <p className="unlock-status">Unlocking API</p>
    </main>
  )
}
