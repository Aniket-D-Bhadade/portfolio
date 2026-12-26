/* A project case study, laid out as its own short chapter. */
import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import type { Content } from '../lib/types'
import { useFX } from '../lib/fx'
import { useGo } from '../components/Chrome'
import { Panel, Panels } from '../components/Page'
import { ProjectArt } from '../components/Art'

export default function CaseFile({ data }: { data: Content }) {
  const { slug } = useParams()
  const { turn } = useFX()
  const go = useGo()
  const nav = useNavigate()
  const i = data.projects.findIndex(p => p.slug === slug)
  const p = data.projects[i]
  useEffect(() => { window.scrollTo(0, 0) }, [slug])
  useEffect(() => {
    document.title = p ? `${p.title}, ${data.profile.name}` : 'Project not found'
    return () => { document.title = `${data.profile.name}, ${data.profile.role}` }
  }, [p, data])

  if (!p) return <main className="page"><h1>Project not found</h1><button className="cta" onClick={() => go('projects')}>Back to projects</button></main>
  const next = data.projects[(i + 1) % data.projects.length]
  const parts = [['Problem', p.problem], ['My role', p.role], ['Approach', p.approach], ['Evidence', p.evidence], ['Challenges and trade-offs', p.challenges]]

  return (
    <main className="page case" key={p.slug}>
      <button className="back" onClick={() => go('projects')}>Back to projects</button>
      <Panels className="two">
        <Panel className="wide banner">
          <ProjectArt slug={p.slug} />
          <div><h1>{p.title}</h1><p>{p.summary}</p><p className="note">{p.status}</p></div>
        </Panel>
        {parts.map(([h, t]) => <Panel key={h}><h3>{h}</h3><p>{t}</p></Panel>)}
        <Panel><h3>Technology</h3><ul className="chips">{p.stack.map(s => <li key={s}>{s}</li>)}</ul></Panel>
      </Panels>
      <div className="actions">
        {p.repo && <a className="cta" href={p.repo} target="_blank" rel="noreferrer">View source code</a>}
        {p.demo && <a className="cta" href={p.demo} target="_blank" rel="noreferrer">Open live demo</a>}
        <button className="cta" onClick={() => turn(next.title, () => nav(`/projects/${next.slug}`))}>Next project: {next.title}</button>
      </div>
    </main>
  )
}
