'use client'

import Input from './ui/CustomInput'
import Button from './ui/CustomButton'

interface AccessCodeGateProps {
  code: string
  onCodeChange: (value: string) => void
  error: string
  loading: boolean
  onSubmit: () => void
}

export default function AccessCodeGate({ code, onCodeChange, error, loading, onSubmit }: AccessCodeGateProps) {
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onSubmit()
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <h2 className="text-base font-semibold text-gray-900">Enter your access code</h2>
        <p className="text-sm text-gray-500 mt-1">You need a valid code to access the diagnostic.</p>
      </div>
      <Input
        label="Access Code"
        placeholder="Enter your access code here"
        value={code}
        onChange={(e) => onCodeChange(e.target.value)}
        error={error}
        autoFocus
      />
      <Button type="submit" className="w-full" disabled={!code.trim()} loading={loading}>
        Continue
      </Button>
    </form>
  )
}
