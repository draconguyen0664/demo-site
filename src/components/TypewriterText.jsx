import { useEffect, useState } from 'react'

export function TypewriterText({ text }) {
  const [displayText, setDisplayText] = useState('')
  const [phase, setPhase] = useState('typing')

  useEffect(() => {
    let delay = 34

    if (phase === 'typing') {
      delay = displayText.length < text.length ? 34 : 1400
    }

    if (phase === 'deleting') {
      delay = displayText.length > 0 ? 28 : 420
    }

    const timeoutId = window.setTimeout(() => {
      if (phase === 'typing') {
        if (displayText.length < text.length) {
          setDisplayText(text.slice(0, displayText.length + 1))
          return
        }

        setPhase('deleting')
        return
      }

      if (displayText.length > 0) {
        setDisplayText(text.slice(0, displayText.length - 1))
        return
      }

      setPhase('typing')
    }, delay)

    return () => window.clearTimeout(timeoutId)
  }, [displayText, phase, text])

  return (
    <span className="typewriter-text" aria-label={text}>
      <span aria-hidden="true">{displayText}</span>
      <span className="typewriter-caret" aria-hidden="true" />
    </span>
  )
}
