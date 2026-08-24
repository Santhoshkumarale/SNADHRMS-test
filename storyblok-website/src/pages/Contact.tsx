import { useState, type FormEvent } from 'react'
import AnimatedSection from '../components/AnimatedSection'
import MotionButton from '../components/MotionButton'

type FormValues = {
  name: string
  email: string
  phone: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const emptyValues: FormValues = {
  name: '',
  email: '',
  phone: '',
  message: '',
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  if (!values.name.trim()) {
    errors.name = 'Name is required.'
  }

  if (!values.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }

  if (!values.message.trim()) {
    errors.message = 'Message is required.'
  }

  return errors
}

export default function Contact() {
  const [values, setValues] = useState<FormValues>(emptyValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true)
      setValues(emptyValues)
    }
  }

  return (
    <AnimatedSection animation="fade-up" as="section" className="section contact-page">
      <div className="container narrow">
        <p className="eyebrow">Contact</p>
        <h1 className="section-title">Tell us about your project</h1>
        <p className="section-copy">
          This form is validated in the browser. It does not send data to a backend yet.
        </p>

        {submitted ? (
          <p className="success-message" role="status">
            Thank you! Your message has been submitted successfully.
          </p>
        ) : null}

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <label>
            Name
            <input
              name="name"
              autoComplete="name"
              value={values.name}
              onChange={(event) => setValues({ ...values, name: event.target.value })}
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name ? <span className="field-error">{errors.name}</span> : null}
          </label>

          <label>
            Email
            <input
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(event) => setValues({ ...values, email: event.target.value })}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email ? <span className="field-error">{errors.email}</span> : null}
          </label>

          <label>
            Phone
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={(event) => setValues({ ...values, phone: event.target.value })}
            />
          </label>

          <label>
            Message
            <textarea
              name="message"
              rows={6}
              value={values.message}
              onChange={(event) => setValues({ ...values, message: event.target.value })}
              aria-invalid={Boolean(errors.message)}
            />
            {errors.message ? <span className="field-error">{errors.message}</span> : null}
          </label>

          <MotionButton type="submit" className="button">
            Submit
          </MotionButton>
        </form>
      </div>
    </AnimatedSection>
  )
}
