import { useState } from 'react'
import { companySizes, demoModules } from '../../data/features'
import Button from './Button'

interface FormData {
  fullName: string
  email: string
  phone: string
  company: string
  jobTitle: string
  companySize: string
  modules: string[]
  message: string
}

const initial: FormData = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  jobTitle: '',
  companySize: '',
  modules: [],
  message: '',
}

export default function DemoForm() {
  const [form, setForm] = useState<FormData>(initial)
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const e: Partial<Record<keyof FormData, string>> = {}
    if (!form.fullName.trim()) e.fullName = 'Full name is required'
    if (!form.email.trim()) e.email = 'Business email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email address'
    if (!form.company.trim()) e.company = 'Company name is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (validate()) setSubmitted(true)
  }

  const toggleModule = (mod: string) => {
    setForm((prev) => ({
      ...prev,
      modules: prev.modules.includes(mod)
        ? prev.modules.filter((m) => m !== mod)
        : [...prev.modules, mod],
    }))
  }

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
        <div className="text-4xl mb-4">✓</div>
        <h3 className="text-xl font-semibold text-green-800 mb-2">Demo Request Received!</h3>
        <p className="text-green-700">Thank you! Our team will get in touch with you shortly to schedule your demo.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <Field label="Full Name" id="fullName" required error={errors.fullName}>
        <input id="fullName" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className={inputClass(errors.fullName)} />
      </Field>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Business Email" id="email" required error={errors.email}>
          <input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass(errors.email)} />
        </Field>
        <Field label="Phone Number" id="phone">
          <input id="phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputClass()} />
        </Field>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Company Name" id="company" required error={errors.company}>
          <input id="company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className={inputClass(errors.company)} />
        </Field>
        <Field label="Job Title" id="jobTitle">
          <input id="jobTitle" value={form.jobTitle} onChange={(e) => setForm({ ...form, jobTitle: e.target.value })} className={inputClass()} />
        </Field>
      </div>
      <Field label="Company Size" id="companySize">
        <select id="companySize" value={form.companySize} onChange={(e) => setForm({ ...form, companySize: e.target.value })} className={inputClass()}>
          <option value="">Select size</option>
          {companySizes.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </Field>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Modules Interested In</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {demoModules.map((mod) => (
            <label key={mod} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={form.modules.includes(mod)}
                onChange={() => toggleModule(mod)}
                className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              {mod}
            </label>
          ))}
        </div>
      </div>
      <Field label="Message" id="message">
        <textarea id="message" rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={inputClass()} placeholder="Tell us about your HR needs..." />
      </Field>
      <Button type="submit" size="lg" className="w-full sm:w-auto">Request a Demo</Button>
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
  return `w-full px-4 py-2.5 rounded-lg border ${error ? 'border-red-400' : 'border-gray-300'} focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent`
}
