'use client'

import { useAccessCode } from '@/hooks/useAccessCode'
import AccessCodeGate from '@/components/AccessCodeGate'
import DiagnosticForm from '@/components/DiagnosticForm'

export default function Home() {
  const { code, setCode, error, isUnlocked, loading, validate } = useAccessCode()

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 w-full max-w-md">
        <div className="mb-8">
          <p className="text-xs font-bold tracking-widest uppercase text-gray-400">
            Sarah Khan Associates
          </p>
          <h1 className="text-2xl font-bold text-gray-900 mt-1">Thrive by Design</h1>
          <p className="text-sm text-gray-500 mt-1">Behavioural Diagnostic</p>
        </div>
        {!isUnlocked ? (
          <AccessCodeGate
            code={code}
            onCodeChange={setCode}
            error={error}
            loading={loading}
            onSubmit={validate}
          />
        ) : (
          <DiagnosticForm />
        )}
      </div>
    </main>
  )
}
