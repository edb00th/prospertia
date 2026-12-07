'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ContactForm } from '@/components/contact-form'
import { services } from '@/lib/site-content'

const CALENDLY = 'https://calendly.com/prospertia/discovery-call'

const capabilityCopy: Record<string, string> = {
  'marketing-growth': 'Positioning, go-to-market, campaigns, content, SEO, creative and paid media.',
  'sales-hubspot': 'CRM strategy, pipeline design, sales enablement, automation, reporting and HubSpot delivery.',
  'web-technology': 'Websites, customer journeys, analytics, integrations and marketing technology oversight.',
  'ai-transformation': 'Practical AI adoption and workflow automation that improve output without adding roles.',
}
const method = ['Align', 'Diagnose', 'Prioritise', 'Design', 'Deliver', 'Improve']
const faqs = [
  ['Who does Prospertia work with?', 'Founders, CEOs and commercial leaders at B2B startups, scale-ups and established businesses that need joined-up capability without another permanent senior hire.'],
  ['Can you review our sales and marketing technology stack?', 'Yes. The Growth Audit assesses CRM, sales tools, martech, website, analytics, automation, integrations and AI — then identifies what to keep, replace, connect or stop paying for.'],
  ['How does Prospertia keep the operating model lean?', 'You get senior direction, hands-on delivery and specialist depth when needed, without carrying every capability as fixed headcount.'],
  ['Why not use a full-service agency?', 'Agencies often organise around channels. Prospertia organises around commercial priorities, connects marketing, sales and technology, and stays accountable for delivery.'],
  ['Is Prospertia a HubSpot implementation specialist?', 'Prospertia defines the CRM strategy and roadmap, then coordinates proven HubSpot and RevOps specialists for deep technical implementation.'],
  ['Can we start smaller?', 'Yes. The Commercial Growth Audit is a standalone review with clear decisions and a prioritised 90-day roadmap. There is no obligation to continue.'],
]

function Arrow() { return <span className="ph-arrow" aria-hidden="true" /> }
function BookingLink({ children, className = 'ph-button ph-button-primary' }: { children: React.ReactNode, className?: string }) { return <a href={CALENDLY} target="_blank" rel="noreferrer" className={className}>{children}<Arrow /></a> }

export function PremiumHome() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  useEffect(() => {
    document.documentElement.classList.add('ph-motion-ready')
    const nodes = document.querySelectorAll<HTMLElement>('.ph-reveal')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach((node) => node.classList.add('ph-visible'))
      return () => document.documentElement.classList.remove('ph-motion-ready')
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('ph-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.04, rootMargin: '120px 0px 120px 0px' })
    nodes.forEach((node) => observer.observe(node))
    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('ph-motion-ready')
    }
  }, [])
  return (
    <main id="main-content">
      <section className="ph-hero" id="top">
        <div className="ph-hero-copy">
          <p className="ph-eyebrow">B2B growth consultancy</p>
          <h1>One senior partner.<br /><em>A clear plan.</em></h1>
          <p className="ph-lead">The Commercial Growth Audit helps B2B leaders see where marketing, sales and technology spend is going and what to prioritise over the next 90 days.</p>
          <div className="ph-actions">
            <a href="#contact" className="ph-button ph-button-primary">Enquire about the audit <Arrow /></a>
            <a href="#audit" className="ph-text-link">See what’s included <span aria-hidden="true">↓</span></a>
          </div>
          <p className="ph-call-note">From £2,500 · Typically 2–3 weeks · Standalone engagement</p>
        </div>
        <div className="ph-system" aria-label="Prospertia commercial system">
          <div className="ph-system-ring ph-system-ring-1" />
          <div className="ph-system-ring ph-system-ring-2" />
          <div className="ph-system-ring ph-system-ring-3" />
          <span className="ph-system-line ph-system-line-1" />
          <span className="ph-system-line ph-system-line-2" />
          <span className="ph-system-line ph-system-line-3" />
          <span className="ph-system-line ph-system-line-4" />
          <div className="ph-system-core-wrap"><div className="ph-system-glow" aria-hidden="true" /><div className="ph-system-core"><img src="/logo-mark-color.png" alt="Prospertia" width="164" height="149" /></div></div>
          {services.map(({ slug, title }, i) => <div key={slug} className={`ph-orbit ph-orbit-${i+1}`}><span>0{i+1}</span><strong>{title}</strong></div>)}
        </div>
      </section>

      <section className="ph-signal" aria-label="Prospertia approach"><div className="ph-signal-track">{[0, 1].map((copy) => <div className="ph-signal-group" aria-hidden={copy === 1} key={copy}><span>Launch lean</span><span>Scale smarter</span><span>Joined-up growth</span><span>Senior direction</span><span>Hands-on delivery</span><span>Less overhead</span></div>)}</div></section>

      <section className="ph-section ph-reveal ph-audit" id="audit"><div className="ph-audit-intro"><p className="ph-eyebrow">The recommended starting point</p><h2>Commercial Growth Audit</h2><p>Find what is constraining growth, where budget is being diluted and what to do next.</p><div className="ph-audit-price"><strong>From £2,500</strong><span>Typically completed in 2–3 weeks</span></div><a href="#contact" className="ph-button ph-button-primary">Enquire about an audit <Arrow /></a></div><div className="ph-audit-details"><div><span>01</span><h3>Review the system</h3><p>Assess go-to-market, marketing, sales, CRM, website, analytics, automation, AI and the technology stack.</p></div><div><span>02</span><h3>Make the decisions</h3><p>Decide what to keep, replace, integrate or stop — and where flexible capability is smarter than hiring.</p></div><div><span>03</span><h3>Focus investment</h3><p>Direct budget and leadership attention towards the tools, campaigns and media most likely to drive growth.</p></div><aside><strong>What you receive</strong><ul><li>Leadership and commercial review</li><li>Technology and capability decisions</li><li>Prioritised 90-day roadmap</li><li>Investment and delivery priorities</li></ul><small>Standalone engagement. No obligation to continue.</small></aside></div></section>

      <section className="ph-section ph-proof" id="work">
        <div className="ph-proof-grid">
          <div>
            <p className="ph-eyebrow ph-eyebrow-light">Selected work</p>
            <h2>Invevo</h2>
            <p>A multi-year partnership with a growing B2B SaaS team.</p>
          </div>
          <div>
            <h3>Working alongside the internal team</h3>
            <p>Prospertia provides senior direction and hands-on support across marketing, the website, content, creative and HubSpot. Prospertia also coordinates specialists for technical delivery.</p>
          </div>
        </div>
      </section>

      <section className="ph-section ph-reveal ph-problem"><div><p className="ph-eyebrow">The leadership challenge</p><h2>Growth investment gets absorbed by complexity.</h2></div><div className="ph-problem-copy"><p>Disconnected agencies, underused tools and premature hires add cost without building momentum.</p><ul><li>No single view across marketing, sales and technology</li><li>CRM, martech and sales tools overlap or go underused</li><li>Budget funds coordination instead of demand</li><li>Teams stay busy without clear priorities</li></ul></div></section>

      <section className="ph-section ph-reveal ph-approach" id="approach"><p className="ph-eyebrow ph-eyebrow-light">The Prospertia operating model</p><h2><span className="ph-heading-line">Senior direction.</span><br/><em>Flexible delivery.</em></h2><p>One accountable partner works with leadership, delivers directly and adds specialist depth only where needed.</p><div className="ph-model"><div><span>01 / Lead</span><h3>Leadership alignment</h3><p>Turn business goals into clear priorities, investment choices and ownership.</p></div><div><span>02 / Do</span><h3>Hands-on execution</h3><p>Build the campaigns, websites, content, systems and sales enablement that create momentum.</p></div><div><span>03 / Scale</span><h3>Specialist depth</h3><p>Add proven technical specialists when required, coordinated through Prospertia.</p></div></div></section>

      <section className="ph-section ph-reveal" id="services">
        <div className="ph-section-head">
          <div><p className="ph-eyebrow">What we do</p><h2>Four capabilities.<br />One commercial system.</h2></div>
          <p>Connect strategy, tools and execution through one senior partner — with specialist depth where it adds value.</p>
        </div>
        <div className="ph-capabilities">
          {services.map(({ slug, title, short }, i) => (
            <article key={slug}>
              <span aria-hidden="true">0{i+1}</span>
              <h3><Link href={`/services/${slug}`} className="ph-capability-link"><span>{title}</span><Arrow /></Link></h3>
              <p>{capabilityCopy[slug] ?? short}</p>
              <div className="ph-cap-line" />
            </article>
          ))}
        </div>
      </section>

      <section className="ph-section ph-reveal ph-method-section" id="method"><div className="ph-method-sticky"><p className="ph-eyebrow">The method</p><h2>From priorities to progress.</h2><p>Diagnose clearly, decide quickly and deliver what matters.</p></div><div className="ph-method-list">{method.map((item, i) => <div key={item}><span>0{i+1}</span><h3>{item}</h3><p>{['Agree the outcome, constraints and ambition.','Find the gaps across proposition, pipeline, people, tools and data.','Choose the few moves that deserve attention now.','Define the operating model, stack, campaigns and roadmap.','Execute directly and coordinate specialists.','Measure, learn and reinvest in what works.'][i]}</p></div>)}</div></section>

      <section className="ph-trust"><p>One senior relationship. Clear decisions. Visible delivery.</p><div><span>Senior input</span><span>No account layers</span><span>Clear ownership</span><span>Visible delivery</span></div></section>

      <section className="ph-section ph-reveal" id="pricing"><div className="ph-section-head"><div><p className="ph-eyebrow">After the audit</p><h2>Choose the support the roadmap needs.</h2></div><p>From leadership advice to embedded delivery — without defaulting to another hire.</p></div><div className="ph-pricing"><div className="ph-project-price"><p className="ph-eyebrow">Start here</p><h3>Commercial Growth Audit</h3><strong>From £2,500</strong><p>Commercial and technology decisions, aligned in a 90-day roadmap.</p><a href="#audit" className="ph-text-link">Review the audit <span aria-hidden="true">↑</span></a></div><div className="ph-retainers"><article><span>Leadership advisory</span><strong>From £2,000</strong><small>per month</small><p>Senior challenge and decision support for leaders with an internal team.</p></article><article className="ph-featured"><span>Fractional Growth Partner · recommended</span><strong>From £5,000</strong><small>per month · 6-month initial term</small><p>Cross-functional leadership with hands-on delivery across every commercial lever.</p><BookingLink>Discuss Growth Partner</BookingLink></article><article><span>Embedded delivery</span><strong>From £7,500</strong><small>per month</small><p>Deeper delivery ownership and specialist coordination without building the full team.</p></article></div></div></section>

      <section className="ph-section ph-reveal ph-faq" id="faq"><div><p className="ph-eyebrow">Frequently asked</p><h2>What leadership teams ask.</h2></div><div>{faqs.map(([q,a], i) => <div className="ph-faq-item" key={q}><button onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i}><span>{q}</span><b>{openFaq === i ? '−' : '+'}</b></button>{openFaq === i && <p>{a}</p>}</div>)}</div></section>

      <section className="ph-section ph-contact" id="contact" aria-labelledby="audit-enquiry-title" tabIndex={-1}>
        <div>
          <h2 id="audit-enquiry-title">Enquire about the Growth Audit</h2>
          <p>Tell us where you need clarity. We’ll get back to you to discuss whether the audit is a good fit and what it would cover.</p>
          <BookingLink className="ph-button ph-button-light">Book a discovery call</BookingLink>
          <small>30 minutes · No preparation needed</small>
        </div>
        <ContactForm labelledBy="audit-enquiry-title" audit />
      </section>
    </main>

  )
}
