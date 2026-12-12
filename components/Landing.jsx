import Head from 'next/head'
import { useState } from 'react'
import content from '../content.json'
import specialties from '../specialties.json'
import Enquiry from './Enquiry'
import FollowUp from './FollowUp'

const origin = process.env.NEXT_PUBLIC_SITE_ORIGIN || 'https://maruthuva-vazhikati.finitecoati9.chatgpt.site'
const sections = ['home', 'about', 'services', 'specialties', 'help', 'contact']
const hero = '/patient-guide.jpg'
const servicePhotos = ['/patient-guide.jpg', '/facilitator-team.jpg', '/notes.jpg']

export default function Landing({ lang }) {
  const copy = content[lang]
  const tamil = lang === 'ta'
  const locale = tamil ? 'ta-IN' : 'en-IN'
  const url = origin + (tamil ? '/ta/' : '/')
  const departments = specialties.map(pair => pair[tamil ? 1 : 0])
  const [query, setQuery] = useState('')
  const [audience, setAudience] = useState('customer')
  const [service, setService] = useState('')
  const [department, setDepartment] = useState('')
  const [enquiryVersion, setEnquiryVersion] = useState(0)
  const terms = query.trim().toLowerCase().split(/\s+/)
  const matches = departments.filter((_, index) => {
    const searchable = specialties[index].flat().join(' ').toLowerCase()
    return terms.every(term => searchable.includes(term))
  })

  function startEnquiry(nextAudience, nextService, nextDepartment) {
    setAudience(nextAudience)
    setService(nextService)
    setDepartment(nextDepartment)
    setEnquiryVersion(current => current + 1)
  }

  return <>
    <Head>
      <title>{copy.title}</title>
      <meta name="description" content={copy.description} />
      <meta name="robots" content="noindex" />
      <link rel="canonical" href={url} />
      <link rel="alternate" hrefLang="en-IN" href={origin + '/'} />
      <link rel="alternate" hrefLang="ta-IN" href={origin + '/ta/'} />
      <link rel="alternate" hrefLang="x-default" href={origin + '/'} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={copy.title} />
      <meta property="og:description" content={copy.description} />
      <meta property="og:image" content={origin + hero} />
      <meta property="og:image:alt" content={copy.heroAlt} />
      <meta property="og:url" content={url} />
      <link rel="icon" href="/icon.png" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'WebSite', name: 'Maruthuva Vazhikati',
        alternateName: 'மருத்துவ வழிகாட்டி', url: origin + '/', inLanguage: ['ta-IN', 'en-IN']
      }) }} />
    </Head>
    <a href="#main" className="skip">{copy.skip}</a>
    <header className="site-header"><div className="wrap masthead">
      <a href="#home" className="brand">
        <i className="mark" aria-hidden="true" />
        <span><strong>{copy.brand}</strong><small lang={tamil ? 'en' : 'ta'}>{copy.otherBrand}</small></span>
      </a>
      <nav>{sections.map((id, i) => <a key={id} href={'#' + id}>{copy.nav[i]}</a>)}<a href="#workflow">{copy.workflow}</a></nav>
      <div className="masthead-actions">
        <a className="language" href={tamil ? '/' : '/ta/'} lang={tamil ? 'en' : 'ta'}>{copy.language}</a>
        <a className="button" href="#contact">{copy.contactTitle}</a>
      </div>
    </div></header>
    <main id="main">
      <section className="hero" id="home">
        <figure><img src={hero} width="1440" height="810" fetchPriority="high" alt={copy.heroAlt} /></figure>
        <div className="wrap">
          <div className="hero-intro">
            <h1>{copy.brand}</h1>
            <p className="hero-tagline">{copy.tagline}</p>
          </div>
          <a className="button hero-cta" href="#workflow">{copy.customerAction}</a>
        </div>
      </section>
      <section className="audience-band">
        <div className="wrap split-paths">
              <article id="customers">
                <h2>{copy.customers}</h2>
                <p>{copy.customerText}</p>
                <a href="#workflow">{copy.customerAction}</a>
              </article>
              <article>
                <h2>{copy.facilitators}</h2>
                <p>{copy.facilitatorText}</p>
                <a href="#facilitators">{copy.partnerAction}</a>
              </article>
        </div>
      </section>
      <section id="about" className="wrap about-section">
        <img src="/consultation.jpg" alt="" loading="lazy" />
        <div>
          <h2>{copy.nav[1]}</h2><p className="section-lede">{copy.intro}</p><p>{copy.aboutText}</p>
          <div className="about-values">
            {[copy.vision, copy.mission].map(([title, body]) => <div key={title}><h3>{title}</h3><p>{body}</p></div>)}
          </div>
        </div>
      </section>
      <section id="services" className="services-band"><div className="wrap areas">
        <h2>{copy.nav[2]}</h2>
        <div className="service-list">
          {copy.services.map(([title, body], index) => <article key={title}>
            {servicePhotos[index] && <img src={servicePhotos[index]} alt="" loading="lazy" />}
            <div>
              <h3>{title}</h3><p>{body}</p>
            </div>
            <a href={index === 5 ? '#reminders' : '#contact'} onClick={index === 5 ? undefined : () => startEnquiry('customer', title, '')}>
              {index === 5 ? copy.reminderAction : copy.patientDraft}
            </a>
          </article>)}
        </div>
      </div></section>
      <section id="specialties" className="wrap specialty-section">
        <div className="specialty-intro">
          <div><h2>{copy.specialtyTitle}</h2><p>{copy.specialtyIntro}</p></div>
          <label>{copy.search}<input type="search" value={query} onChange={event => setQuery(event.target.value)} /></label>
        </div>
        {matches.length ? <div className="directory">
          {matches.map(([title, topics]) => <article key={title}>
            <h3>{title}</h3><p>{topics}</p>
            <a href="#contact" onClick={() => startEnquiry('customer', copy.services[0][0], title)}>{copy.patientDraft}</a>
          </article>)}
        </div> : <p role="status">{copy.noResults}</p>}
        <p className="source-link"><a href="https://medlineplus.gov/healthtopics.html">{copy.sources} · MedlinePlus</a></p>
      </section>
      <section id="workflow" className="process">
        <div className="wrap workflow">
          <div>
            <h2>{copy.workflow}</h2>
            <a className="button" href="#contact">{copy.contactTitle}</a>
          </div>
          <ol>{copy.steps.map(([title, body]) => <li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ol>
        </div>
      </section>
      <section id="facilitators" className="wrap partner-section">
        <div>
          <h2>{copy.partnerTitle}</h2><p>{copy.partnerIntro}</p>
          <ul>{copy.partnerSteps.map(step => <li key={step}>{step}</li>)}</ul>
          <a className="button" href="#contact" onClick={() => startEnquiry('facilitator', '', '')}>{copy.partnerDraft}</a>
        </div>
        <article>
          <img src="/facilitator-team.jpg" alt="" loading="lazy" />
          <h3>{copy.associates}</h3><p>{copy.associateText}</p>
        </article>
      </section>
      <FollowUp copy={copy} locale={locale} />
      <section className="wrap faq" id="help">
        <h2>{copy.helpTitle}</h2>
        <div>{copy.faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </section>
      <Enquiry key={enquiryVersion} copy={copy} audience={audience} setAudience={setAudience} service={service} setService={setService} departments={departments} department={department} setDepartment={setDepartment} />
    </main>
    <footer className="site-footer"><div className="wrap footer">
      <div><strong>{copy.brand}</strong><p>{copy.tagline}</p><p>{copy.location}</p></div>
      <nav aria-label={copy.nav[0]}>{sections.slice(1).map((id, i) => <a key={id} href={'#' + id}>{copy.nav[i + 1]}</a>)}</nav>
      <a className="button" href="#contact">{copy.contactTitle}</a>
    </div></footer>
  </>
}
