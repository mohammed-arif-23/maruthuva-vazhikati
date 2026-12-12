import { useRef, useState } from 'react'

export default function Enquiry({ copy, audience, setAudience, service, setService, departments, department, setDepartment }) {
  const [draft, setDraft] = useState('')
  const [copied, setCopied] = useState(false)
  const textArea = useRef(null)
  const partner = audience === 'facilitator'

  function prepare(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const lines = partner
      ? [[copy.organisationField, fields.get('organisation')], [copy.townField, fields.get('town')], [copy.languageField, fields.get('languages')]]
      : [[copy.serviceField, service], [copy.departmentField, department]]
    setDraft([partner ? copy.partnerMessage : copy.patientMessage, ...lines.filter(([, value]) => value?.trim()).map(([label, value]) => `${label} — ${value.trim()}`)].join('\n'))
    setCopied(false)
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft)
      setCopied(true)
    } catch {
      textArea.current.focus()
      textArea.current.select()
    }
  }

  function selectAudience(value) {
    setAudience(value)
    setDraft('')
  }

  return (
    <section id="contact" className="enquiry">
      <div className="wrap enquiry-grid">
        <div>
          <h2>{copy.contactTitle}</h2>
          <p className="enquiry-intro">{copy.intro}</p>
          <div className="audience-toggle">
            <button type="button" aria-pressed={!partner} onClick={() => selectAudience('customer')}>{copy.customers}</button>
            <button type="button" aria-pressed={partner} onClick={() => selectAudience('facilitator')}>{copy.facilitators}</button>
          </div>
        </div>
        <form onSubmit={prepare} onChange={() => setDraft('')}>
          {partner ? <>
            <label>{copy.organisationField}<input name="organisation" required maxLength={120}/></label>
            <label>{copy.townField}<input name="town" required maxLength={120}/></label>
            <label>{copy.languageField}<input name="languages" maxLength={120}/></label>
          </> : <>
            <label>{copy.serviceField}
              <select required value={service} onChange={event => setService(event.target.value)}>
                <option value="">{copy.select}</option>
                {copy.services.map(([title]) => <option key={title}>{title}</option>)}
              </select>
            </label>
            <label>{copy.departmentField}
              <select value={department} onChange={event => setDepartment(event.target.value)}>
                <option value="">{copy.optional}</option>
                {departments.map(([title]) => <option key={title}>{title}</option>)}
              </select>
            </label>
          </>}
          <button className="button">{partner ? copy.partnerDraft : copy.patientDraft}</button>
          {draft && <div>
            <p role="status">{copy.draftStatus}</p>
            <textarea ref={textArea} aria-label={copy.contactTitle} readOnly value={draft} rows={5} />
            <button className="copy" type="button" onClick={copyDraft}>{copied ? copy.copied : copy.copy}</button>
          </div>}
        </form>
      </div>
    </section>
  )
}
