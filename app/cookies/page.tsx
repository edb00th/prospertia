import type { Metadata } from 'next'
import Link from 'next/link'
import { PageIntro } from '@/components/marketing'
import { site } from '@/lib/site-content'

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'How Prospertia uses cookies and similar technologies on this website.',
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

export default function CookiesPage() {
  return (
    <main id="main-content">
      <PageIntro
        eyebrow="Legal"
        title="Cookie Policy"
        copy={`Last updated: ${LAST_UPDATED}. This explains what cookies and similar technologies this website uses, and why.`}
      />
      <section className="mx-auto flex max-w-3xl flex-col gap-10 px-5 py-16 lg:px-8 lg:py-24">
        <Section title="What cookies are">
          <p>Cookies are small text files a website can store on your device to remember information — such as your preferences, or how you use a site. Some cookies are essential for a site to function; others are used for analytics, personalisation or advertising.</p>
        </Section>

        <Section title="What this site actually uses">
          <p>This site is intentionally light on tracking. We do not run advertising pixels, and we do not use Google Analytics or any similar tool that relies on tracking cookies or cross-site identifiers.</p>
          <p>Site analytics are provided by Vercel Analytics, which is cookie-free: it measures aggregated, anonymised traffic (such as page views) without setting a tracking cookie or building a profile of you as an individual.</p>
          <p>Your browser may still store small amounts of strictly necessary technical data — for example, to remember that you dismissed a banner, or to keep a form working correctly as you fill it in. This is not used to track you across sites and cannot be used to identify you personally.</p>
        </Section>

        <Section title="Third-party services">
          <p>If you click through to book a call, you will land on Calendly, a separate website that may set its own cookies under its own cookie and privacy policies — this happens on Calendly&apos;s site, not ours, and is outside our control. The same applies to any other external link you choose to follow from this site, including our LinkedIn page.</p>
          <p>Submitting an enquiry form on this site sends your entry to our email delivery providers (Resend and Web3Forms) so we can respond to you. This is a one-off data transfer to process your enquiry, not an ongoing cookie or tracking relationship.</p>
        </Section>

        <Section title="Managing cookies">
          <p>Because this site does not rely on non-essential cookies, there is generally nothing for you to opt out of here. If you would like to control or clear cookies anyway — including any set by third-party sites you visit via a link from here — you can do so in your browser settings:</p>
          <ul className="flex list-disc flex-col gap-2 pl-5">
            <li><a className="font-semibold text-primary underline-offset-4 hover:underline" href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noreferrer">Google Chrome</a></li>
            <li><a className="font-semibold text-primary underline-offset-4 hover:underline" href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" target="_blank" rel="noreferrer">Safari</a></li>
            <li><a className="font-semibold text-primary underline-offset-4 hover:underline" href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop" target="_blank" rel="noreferrer">Firefox</a></li>
            <li><a className="font-semibold text-primary underline-offset-4 hover:underline" href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noreferrer">Microsoft Edge</a></li>
          </ul>
          <p>Blocking cookies generally should not affect how this site works, since we do not depend on them for core functionality.</p>
        </Section>

        <Section title="Changes to this policy">
          <p>If the tools we use on this site change — for example, if we add a feature that requires a cookie — we will update this page. The &ldquo;last updated&rdquo; date at the top will always reflect the current version. See also our <Link className="font-semibold text-primary underline-offset-4 hover:underline" href="/privacy">Privacy Policy</Link> for how we handle personal data more broadly.</p>
        </Section>

        <Section title="Contact">
          <p>Questions about this policy can be sent to <a className="font-semibold text-primary underline-offset-4 hover:underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
        </Section>
      </section>
    </main>
  )
}
