import { useState } from 'react'

export interface FormData {
  name: string
  organisation: string
  communication: string
}

interface SubmitState {
  loading: boolean
  success: boolean
  error: string
}

export function useSubmitForm() {
  const [state, setState] = useState<SubmitState>({
    loading: false,
    success: false,
    error: '',
  })

  async function submit(data: FormData) {
    setState({ loading: true, success: false, error: '' })
    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('Submission failed')
      setState({ loading: false, success: true, error: '' })
    } catch {
      setState({ loading: false, success: false, error: 'Something went wrong. Please try again.' })
    }
  }

  return { ...state, submit }
}
