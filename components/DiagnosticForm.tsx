'use client'

import { useState } from 'react'
import Input from './ui/CustomInput'
import Button from './ui/CustomButton'
import RadioGroup from './ui/CustomRadioGroup'
import { useSubmitForm } from '@/hooks/useSubmitForm'

const COMMUNICATION_OPTIONS = [
  { label: 'Always clear', value: 'Always clear' },
  { label: 'Usually clear', value: 'Usually clear' },
  { label: 'Sometimes unclear', value: 'Sometimes unclear' },
  { label: 'Often unclear', value: 'Often unclear' },
]

export default function DiagnosticForm() {
  const [name, setName] = useState('')
  const [organisation, setOrganisation] = useState('')
  const [communication, setCommunication] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const { loading, success, error: submitError, submit } = useSubmitForm()

  const NAME_REGEX = /^[a-zA-Z\s]*$/
  const isFormComplete =
    name.trim() !== '' &&
    organisation.trim() !== '' &&
    communication !== '' &&
    NAME_REGEX.test(name) &&
    NAME_REGEX.test(organisation)

  function handleNameChange(value: string) {
    setName(value)
    setErrors((prev) => ({
      ...prev,
      name: value && !NAME_REGEX.test(value) ? 'Name must contain letters only' : '',
    }))
  }

  function handleOrganisationChange(value: string) {
    setOrganisation(value)
    setErrors((prev) => ({
      ...prev,
      organisation: value && !NAME_REGEX.test(value) ? 'Organisation must contain letters only' : '',
    }))
  }


  function validate(): boolean {
    const next: Record<string, string> = {}
    if (!name.trim()) next.name = 'Name is required'
    if (!organisation.trim()) next.organisation = 'Organisation is required'
    if (!communication) next.communication = 'Please select an option'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    await submit({ name, organisation, communication })
  }

  if (success) {
    return (
      <div className="text-center py-6 animate-fade-up">
        <div className="flex items-center justify-center mb-6">
          <div className="animate-pop-in animate-ring-pulse w-24 h-24 rounded-full bg-green-100 flex items-center justify-center">
            <span className="text-5xl text-green-500">✓</span>
          </div>
        </div>
        <h2 className="text-lg font-semibold text-gray-900">Response submitted</h2>
        <p className="text-sm text-gray-500 mt-2">Thank you. Your response has been recorded.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <Input
        label="Name"
        placeholder="Your full name"
        value={name}
        onChange={(e) => handleNameChange(e.target.value)}
        error={errors.name}
      />
      <Input
        label="Organisation"
        placeholder="Your organisation"
        value={organisation}
        onChange={(e) => handleOrganisationChange(e.target.value)}
        error={errors.organisation}
      />
      <RadioGroup
        name="communication"
        label="How would you describe communication in your team?"
        options={COMMUNICATION_OPTIONS}
        value={communication}
        onChange={setCommunication}
        error={errors.communication}
      />
      {submitError && <p className="text-sm text-red-500">{submitError}</p>}
      <Button type="submit" loading={loading} disabled={!isFormComplete} className="w-full">
        Submit
      </Button>
    </form>
  )
}
