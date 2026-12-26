import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Content } from '../lib/types'
import Page, { Panel, Panels } from '../components/Page'
import { DeskScene, ProjectArt } from '../components/Art'
import { useGo } from '../components/Chrome'
import { useFX } from '../lib/fx'

export function Cover({ data }: { data: Content }) {
  const p = data.profile
  const go = useGo()
  return (
    <section id="cover" tabIndex={-1} className="page cover" aria-label="Cover">
      <Panels className="cover-grid">
        <Panel className="cover-copy">
          <p className="who">{p.role}</p>
          <h1>{p.name}</h1>
          <p className="headline">{p.headline}</p>
          <p>{p.tagline}</p>
          <div className="actions">
            <button className="cta" onClick={() => go('projects')}>Read my projects</button>
            {p.github && <a href={p.github} target="_blank" rel="noreferrer">GitHub</a>}
            {p.linkedin && <a href={p.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
          </div>
        </Panel>
        <Panel className="cover-art">
          {p.heroImage ? <img src={p.heroImage} alt={`Portrait of ${p.name}`} /> : <DeskScene />}
          <p className="caption">Another evening, another problem worth solving.</p>
        </Panel>
      </Panels>
      <footer className="page-no">Scroll to read, or use the arrow keys to turn pages</footer>
    </section>
  )
}

export function About({ data }: { data: Content }) {
  const a = data.about
  return (
    <Page id="about" title="About">
      <Panels className="about-grid">
        <Panel className="wide tone"><p className="bubble">{a.intro}</p></Panel>
        <Panel className="wide"><p className="lead">{a.bio}</p></Panel>
        <Panel><h3>What I care about</h3><p>{a.cares}</p></Panel>
        <Panel><h3>What I am learning</h3><p>{a.learning}</p></Panel>
        <Panel><h3>How I work</h3><p>{a.approach}</p></Panel>
      </Panels>
    </Page>
  )
}

export function Profile({ data }: { data: Content }) {
  return (
    <Page id="profile" title="Profile">
      <Panels className="two">
        {data.profile_facts.map(f => <Panel key={f.label}><h3>{f.label}</h3><p>{f.value}</p></Panel>)}
      </Panels>
    </Page>
  )
}

export function Skills({ data }: { data: Content }) {
  return (
    <Page id="skills" title="Skills">
      <Panels className="two">
        {data.skills.map(s => (
          <Panel key={s.group}>
            <h3>{s.group}</h3>
            <ul className="chips">{s.items.map(i => <li key={i}>{i}</li>)}</ul>
            <p className="note">{s.evidence}</p>
          </Panel>
        ))}
      </Panels>
    </Page>
  )
}

export function Projects({ data }: { data: Content }) {
  const { turn } = useFX()
  const nav = useNavigate()
  return (
    <Page id="projects" title="Projects">
      <Panels className="project-grid">
        {data.projects.map((p, i) => (
          <Panel key={p.slug} className={i === 0 ? 'wide' : ''}>
            <button className="project" onClick={() => turn(p.title, () => nav(`/projects/${p.slug}`))}>
              <span className="thumb"><ProjectArt slug={p.slug} /></span>
              <span className="project-title">{p.title}</span>
              <span>{p.summary}</span>
              <span className="read">Read case study</span>
            </button>
          </Panel>
        ))}
      </Panels>
    </Page>
  )
}

export function Journey({ data }: { data: Content }) {
  return (
    <Page id="journey" title="Journey">
      <Panels className="journey">
        {data.journey.map(s => (
          <Panel key={s.title}><time>{s.when}</time><div><h3>{s.title}</h3><p>{s.detail}</p></div></Panel>
        ))}
      </Panels>
    </Page>
  )
}

type State = { kind: 'idle' | 'sending' | 'sent' } | { kind: 'error'; text: string }

export function Contact({ data }: { data: Content }) {
  const [state, setState] = useState<State>({ kind: 'idle' })
  const p = data.profile

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setState({ kind: 'sending' })
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) })
      if (!res.ok) {
        throw new Error(res.status === 429 ? 'Too many messages. Try again in a few minutes.'
          : res.status === 422 ? 'Check your email address, and write at least 10 characters.'
          : 'The message did not send. Please try again.')
      }
      form.reset()
      setState({ kind: 'sent' })
    } catch (err) {
      setState({ kind: 'error', text: err instanceof TypeError ? 'No connection to the server. Please try again.' : (err as Error).message })
    }
  }

  const links = [['Email', p.email && `mailto:${p.email}`], ['GitHub', p.github], ['LinkedIn', p.linkedin], ['Resume', p.resume]].filter(l => l[1])
  return (
    <Page id="contact" title="Contact">
      <Panels className="contact-grid">
        <Panel className="tone">
          <p className="bubble">{data.contact.closing}</p>
          {links.length > 0 && <ul className="links">{links.map(([l, h]) => <li key={l}><a href={h} target="_blank" rel="noreferrer">{l}</a></li>)}</ul>}
        </Panel>
        <Panel>
          <p>{data.contact.note}</p>
          <form onSubmit={send}>
            <label>Name<input name="name" required maxLength={80} autoComplete="name" /></label>
            <label>Email<input name="email" type="email" required autoComplete="email" /></label>
            <label>Message<textarea name="message" required minLength={10} maxLength={4000} rows={5} /></label>
            <input name="website" className="trap" tabIndex={-1} autoComplete="off" aria-hidden />
            <button className="cta" disabled={state.kind === 'sending'}>{state.kind === 'sending' ? 'Sending' : 'Send message'}</button>
            <p role="status">{state.kind === 'sent' ? 'Message sent.' : state.kind === 'error' ? state.text : ''}</p>
          </form>
        </Panel>
      </Panels>
    </Page>
  )
}
