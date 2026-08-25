import type { Metadata } from 'next'
import Link from 'next/link'
import { PageIntro } from '@/components/marketing'
import { site } from '@/lib/site-content'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Prospertia collects, uses and protects your personal data.',
}

const LAST_UPDATED = '25 August 2026'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4 border-t border-border pt-10 first:border-t-0 first:pt-0">
      <h2 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">{title}</h2>
      <div className="flex flex-col gap-4 text-lg leading-[1.8] text-muted-foreground">{children}</div>
    </div>
  )
}

export default function PrivacyPage() {
  return (
    <main id="main-content">
      <PageIntro
        eyebrow="Legal"
        title="Privacy Policy"
        copy={`Last updated: ${LAST_UPDATED}. This explains what personal data Prospertia collects when you use this website, why, and what rights you have over it.`}
      />
      <section className="mx-auto flex max-w-3xl flex-col gap-10 px-5 py-16 lg:px-8 lg:py-24">
        <Section title="Who we are">
          <p>Prospertia is a boutique growth and transformation consultancy operated by Ed Booth. For the purposes of UK data protection law, Prospertia is the data controller for the personal data described in this policy.</p>
          <p>You can contact us about anything in this policy at <a className="font-semibold text-primary underline-offset-4 hover:underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </Section>

        <Section title="What we collect">
          <p>We only collect personal data that you choose to give us. We do not require an account and do not collect data passively beyond basic, privacy-friendly site analytics.</p>
          <p>When you submit an enquiry through a form on this site, we collect the information you enter — typically your name, work email address, company name, business stage, and the content of your message.</p>
          <p>When you email us directly, we collect whatever is in that email and any attachments, along with your email address.</p>
          <p>When you book a call through our booking link, you are taken to Calendly, a separate service. Any information you provide there is collected by Calendly directly, under Calendly&apos;s own privacy policy — see &ldquo;Third parties&rdquo; below.</p>
          <p>When you browse the site, we collect aggregated, anonymised usage data (such as which pages are visited and roughly how often) through Vercel Analytics. This does not identify you personally and does not use tracking cookies. See our <Link className="font-semibold text-primary underline-offset-4 hover:underline" href="/cookies">Cookie Policy</Link> for more detail.</p>
        </Section>

        <Section title="How we use it, and why">
          <p>We use enquiry and email data to respond to your questions, discuss a potential engagement, and follow up where appropriate. The legal basis for this is our legitimate interest in running our business and communicating with people who contact us, and — once an engagement is agreed — the steps necessary to enter into or perform a contract with you.</p>
          <p>We use aggregated site analytics to understand which content is useful and to improve the site. The legal basis for this is our legitimate interest in running an effective website, balanced against your right to privacy — which is why this analytics data is anonymised rather than tied to you individually.</p>
          <p>We do not use your data for automated decision-making or profiling, and we do not sell personal data to anyone.</p>
        </Section>

        <Section title="Third parties">
          <p>We use a small number of third-party services to run this site and respond to enquiries. Each processes data under its own privacy policy:</p>
          <ul className="flex list-disc flex-col gap-2 pl-5">
            <li><span className="font-semibold text-foreground">Resend and Web3Forms</span> — used to deliver enquiry form submissions to our inbox.</li>
            <li><span className="font-semibold text-foreground">Calendly</span> — used for booking discovery calls, if you choose to use the booking link.</li>
            <li><span className="font-semibold text-foreground">Vercel</span> — our hosting provider, and the source of our anonymised, cookie-free site analytics.</li>
          </ul>
          <p>We do not otherwise share your personal data with third parties, except where required by law.</p>
        </Section>

        <Section title="International transfers">
          <p>Some of the third parties above may process data outside the UK or European Economic Area. Where that happens, we rely on the safeguards those providers have in place — such as Standard Contractual Clauses or equivalent adequacy arrangements — to ensure your data continues to be protected to UK standards.</p>
        </Section>

        <Section title="How long we keep it">
          <p>We keep enquiry and email correspondence for as long as is reasonably necessary to respond to you, maintain a record of the relationship, and meet any legal, accounting or contractual obligations — typically no longer than a few years after our last contact, unless a longer period is needed (for example, for an ongoing client relationship). Aggregated analytics data is retained by Vercel in line with its own retention settings and is not personally identifiable.</p>
        </Section>

        <Section title="Your rights">
          <p>Under UK GDPR, you have the right to ask us for a copy of the personal data we hold about you, to have inaccurate data corrected, to have data deleted, to restrict or object to how we use it, and to receive your data in a portable format. Where we rely on consent for anything, you can withdraw it at any time.</p>
          <p>To exercise any of these rights, email <a className="font-semibold text-primary underline-offset-4 hover:underline" href={`mailto:${site.email}`}>{site.email}</a>. We will respond within one month.</p>
          <p>If you are unhappy with how we have handled your data, you also have the right to complain to the UK&apos;s data protection regulator, the Information Commissioner&apos;s Office (ICO), at <a className="font-semibold text-primary underline-offset-4 hover:underline" href="https://ico.org.uk" target="_blank" rel="noreferrer">ico.org.uk</a>.</p>
        </Section>

        <Section title="Children">
          <p>This site and our services are directed at businesses, not children. We do not knowingly collect personal data from anyone under 18.</p>
        </Section>

        <Section title="Changes to this policy">
          <p>We may update this policy from time to time, for example if we start using a new tool or service. The &ldquo;last updated&rdquo; date at the top of this page will always reflect the most recent version.</p>
        </Section>

        <Section title="Contact">
          <p>Questions about this policy or how we handle your data can be sent to <a className="font-semibold text-primary underline-offset-4 hover:underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </Section>
      </section>
    </main>
  )
}
