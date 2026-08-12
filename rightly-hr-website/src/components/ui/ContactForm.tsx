import { useState } from 'react'
import { companySizes } from '../../data/features'
import Button from './Button'

interface FormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  company: string
  companySize: string
  subject: string
  message: string
}

const initial: FormData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  company: '',
  companySize: '',
  subject: '',
  message: '',
}

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(initial)
  const [errors, setErrors] = useState<Partial<FormData>>({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const e: Partial<FormData> = {}
    if (!form.firstName.trim()) e.firstName = 'First name is required'
    if (!form.lastName.trim()) e.lastName = 'Last name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email address'
    if (!form.company.trim()) e.company = 'Company name is required'
    if (!form.message.trim()) e.message = 'Message is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (validate()) setSubmitted(true)
  }

  const update = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
        <div className="text-4xl mb-4">✓</div>
        <h3 className="text-xl font-semibold text-green-800 mb-2">Thank you!</h3>
        <p className="text-green-700">Our team will get in touch with you shortly.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="First Name" id="firstName" required error={errors.firstName}>
          <input id="firstName" value={form.firstName} onChange={(e) => update('firstName', e.target.value)} className={inputClass(errors.firstName)} />
        </Field>
        <Field label="Last Name" id="lastName" required error={errors.lastName}>
          <input id="lastName" value={form.lastName} onChange={(e) => update('lastName', e.target.value)} className={inputClass(errors.lastName)} />
        </Field>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Work Email" id="email" required error={errors.email}>
          <input id="email" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} className={inputClass(errors.email)} />
        </Field>
        <Field label="Phone Number" id="phone">
          <input id="phone" type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)} className={inputClass()} />
        </Field>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Company Name" id="company" required error={errors.company}>
          <input id="company" value={form.company} onChange={(e) => update('company', e.target.value)} className={inputClass(errors.company)} />
        </Field>
        <Field label="Company Size" id="companySize">
          <select id="companySize" value={form.companySize} onChange={(e) => update('companySize', e.target.value)} className={inputClass()}>
            <option value="">Select size</option>
            {companySizes.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Subject" id="subject">
        <input id="subject" value={form.subject} onChange={(e) => update('subject', e.target.value)} className={inputClass()} />
      </Field>
      <Field label="Message" id="message" required error={errors.message}>
        <textarea id="message" rows={4} value={form.message} onChange={(e) => update('message', e.target.value)} className={inputClass(errors.message)} />
      </Field>
      <Button type="submit" size="lg" className="w-full sm:w-auto">Submit Request</Button>
    </form>
  )
}

function Field({ label, id, required, error, children }: { label: string; id: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
        {label}{required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-sm text-red-600" role="alert">{error}</p>}
    </div>
  )
}

function inputClass(error?: string) {
  return `w-full px-4 py-2.5 rounded-lg border ${error ? 'border-red-400 focus:ring-red-500' : 'border-gray-300 focus:ring-primary-500'} focus:outline-none focus:ring-2 focus:border-transparent transition-colors`
}
