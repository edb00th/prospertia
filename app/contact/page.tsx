import type { Metadata } from 'next'
import { ContactForm } from '@/components/contact-form'
import { PageIntro } from '@/components/marketing'
import { site } from '@/lib/site-content'

export const metadata: Metadata = { title: 'Contact', description: 'Start a conversation with Prospertia about building a stronger, more predictable growth engine.' }

export default function ContactPage() {
  return (
    <main id="main-content" tabIndex={-1} className="scroll-mt-24">
      <PageIntro eyebrow="Start a conversation" title="Let's make growth feel less uncertain." copy="Tell us what is getting in the way. We will come back with a clear view on whether and how Prospertia can help." />
      <section className="px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:gap-16">
          <div className="flex flex-col gap-5">
            <h2 id="contact-enquiry-title" className="text-3xl font-semibold">Send an enquiry</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">Tell us what you’d like to change and where you need help. We’ll get back to you to discuss your priorities and whether Prospertia is a good fit.</p>
            <a className="font-bold text-primary underline-offset-4 hover:underline" href={site.bookingUrl} target="_blank" rel="noreferrer">Prefer to talk first? Book a discovery call →</a>
          </div>
          <ContactForm labelledBy="contact-enquiry-title" />
        </div>
      </section>
    </main>
  )
}
