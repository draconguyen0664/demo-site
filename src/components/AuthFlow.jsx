import { useState } from 'react'
import { HomePage } from '../pages/HomePage'
import { LoginPage } from '../pages/LoginPage'

export function AuthFlow() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [screen, setScreen] = useState('login')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (password === '2222') {
      setError('')
      setScreen('unlocking')
      window.setTimeout(() => {
        setScreen('home')
        window.scrollTo({ top: 0, behavior: 'instant' })
      }, 7600)
      return
    }

    setError('Incorrect password')
  }

  const handleLogout = () => {
    setPassword('')
    setError('')
    setScreen('login')
  }

  if (screen === 'home') {
    return <HomePage playIntro onLogout={handleLogout} />
  }

  const loginPage = (
    <LoginPage
      error={error}
      isUnlocking={screen === 'unlocking'}
      password={password}
      onSubmit={screen === 'unlocking' ? (event) => event.preventDefault() : handleSubmit}
      onPasswordChange={(event) => {
        setPassword(event.target.value)
        setError('')
      }}
    />
  )

  return loginPage
}
