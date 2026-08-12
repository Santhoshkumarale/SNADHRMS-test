import { useEffect } from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'
import ContactForm from '../components/ui/ContactForm'
import PageHero from '../components/ui/PageHero'
import AnimateOnScroll from '../components/animations/AnimateOnScroll'
import HRAssistantMascot from '../components/mascot/HRAssistantMascot'
import { pageHeroes } from '../data/heroConfig'

export default function Contact() {
  useEffect(() => {
    document.title = 'Contact Us – Rightly HR'
  }, [])

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="Get in touch with our team to learn more about Rightly HR"
        badge="Get in Touch"
        variant={pageHeroes.contact.variant}
        heroImage={pageHeroes.contact.image}
        heroImageAlt={pageHeroes.contact.imageAlt}
        showMascot
        mascotVariant="contact"
        showMascotBubble
      />

      <section className="py-24 bg-surface-cool">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-8">
              <AnimateOnScroll variant="fade-right">
                <div className="flex flex-col sm:flex-row lg:flex-col items-center sm:items-start gap-6">
                  <HRAssistantMascot variant="contact" size="compact" showBubble />
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">We&apos;d Love to Hear From You</h2>
                    <p className="text-gray-600">Whether you have questions about features, pricing, or need a demo, our team is ready to help.</p>
                  </div>
                </div>
              </AnimateOnScroll>
              <div className="space-y-4">
                <ContactInfo icon={<Mail className="w-5 h-5" />} label="Email" value="contact@rightlyhr.com" />
                <ContactInfo icon={<Phone className="w-5 h-5" />} label="Phone" value="+1 (800) 123-4567" />
                <ContactInfo icon={<MapPin className="w-5 h-5" />} label="Office" value="Enterprise Business Center" />
              </div>
            </div>
            <div className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-gray-100 relative overflow-hidden">
              <div className="absolute bottom-4 right-4 hidden md:block pointer-events-none opacity-90">
                <HRAssistantMascot variant="contact" size="mini" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Send Us a Message</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function ContactInfo({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <AnimateOnScroll variant="fade-up">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600 shrink-0">{icon}</div>
        <div>
          <p className="text-sm font-medium text-gray-500">{label}</p>
          <p className="text-gray-900">{value}</p>
        </div>
      </div>
    </AnimateOnScroll>
  )
}
