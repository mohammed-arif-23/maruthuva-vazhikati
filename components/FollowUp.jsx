import { useEffect, useState } from 'react'

const storageKey = 'mv-follow-up-v1'
const snoozeDuration = 10 * 60 * 1000

export default function FollowUp({ copy, locale }) {
  const [reminders, setReminders] = useState([])
  const [now, setNow] = useState(null)
  const [message, setMessage] = useState('')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    function refresh() {
      try {
        const value = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
        setReminders(Array.isArray(value) ? value : [])
        setReady(true)
      } catch {
        setMessage(copy.storageError)
      }
    }
    function tick() { setNow(Date.now()) }
    refresh()
    tick()
    const timer = window.setInterval(tick, 1000)
    window.addEventListener('focus', tick)
    window.addEventListener('storage', refresh)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('focus', tick)
      window.removeEventListener('storage', refresh)
    }
  }, [copy.storageError])

  function update(operation) {
    try {
      const current = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
      const next = operation(Array.isArray(current) ? current : [])
      localStorage.setItem(storageKey, JSON.stringify(next))
      setReminders(next)
      setNow(Date.now())
      setMessage('')
      return true
    } catch {
      setMessage(copy.storageError)
      return false
    }
  }

  function schedule(event) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = new FormData(form)
    const at = new Date(fields.get('when')).getTime()
    if (!Number.isFinite(at) || at <= Date.now()) {
      setMessage(copy.future)
      return
    }
    const item = { id: crypto.randomUUID(), kind: Number(fields.get('kind')), at }
    if (update(items => [...items, item])) form.reset()
  }

  const sorted = [...reminders].sort((a, b) => a.at - b.at)
  const due = sorted.filter(item => now !== null && item.at <= now)

  function dismiss(id) { update(items => items.filter(item => item.id !== id)) }
  function snooze(id) {
    update(items => items.map(item => item.id === id ? { ...item, at: Date.now() + snoozeDuration } : item))
  }

  const formatter = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' })

  return (
    <section id="reminders" className="wrap reminder-section">
      <div>
        <h2>{copy.reminderTitle}</h2>
        <p>{copy.reminderIntro}</p>
      </div>
      <div className="reminder-panel">
        <form onSubmit={schedule}>
          <label>{copy.reminderKind}
            <select name="kind">{copy.reminderTypes.map((kind, i) => <option key={kind} value={i}>{kind}</option>)}</select>
          </label>
          <label>{copy.date}<input name="when" type="datetime-local" required /></label>
          <button className="button" disabled={!ready}>{copy.save}</button>
          {message && <p role="status">{message}</p>}
        </form>
        {sorted.some(item => item.at > now) && <div className="reminder-list">
          <h3>{copy.upcoming}</h3>
          <ul>{sorted.filter(item => item.at > now).map(item => (
            <li key={item.id}>
              <span>{copy.reminderTypes[item.kind]} · {formatter.format(item.at)}</span>
              <button type="button" onClick={() => dismiss(item.id)}>{copy.remove}</button>
            </li>
          ))}</ul>
        </div>}
      </div>
      {due.length > 0 && <aside className="due-panel" aria-label={copy.due}>
        <h3 role="alert">{copy.due}</h3>
        {due.map(item => <div className="due-item" key={item.id}>
          <p>{copy.reminderTypes[item.kind]} · {formatter.format(item.at)}</p>
          <button type="button" onClick={() => snooze(item.id)}>{copy.snooze}</button>
          <button type="button" onClick={() => dismiss(item.id)}>{copy.done}</button>
        </div>)}
      </aside>}
    </section>
  )
}
