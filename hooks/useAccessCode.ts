import { useState } from 'react'

const CORRECT_CODE = 'SKA2026'

export function useAccessCode() {
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [loading, setLoading] = useState(false)

  function validate() {
    setLoading(true)
    setTimeout(() => {
      if (code.trim().toUpperCase() === CORRECT_CODE) {
        setError('')
        setIsUnlocked(true)
      } else {
        setError('Invalid access code. Please try again.')
      }
      setLoading(false)
    }, 1000)
  }

  return { code, setCode, error, isUnlocked, loading, validate }
}
