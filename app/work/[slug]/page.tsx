import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { TLink } from '@/components/Shell'
import L from '@/components/Mask'
import { getProject, projects } from '@/data/projects'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug)
  return p
    ? {
        title: p.fullTitle,
        description: p.summary,
        openGraph: {
          title: p.fullTitle,
          description: p.summary,
          images: [p.images[0]],
        },
      }
    : {}
}

const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <section className="row wrap">
    <h2 className="meta" data-reveal>{label}</h2>
    <div className="rc" data-reveal>{children}</div>
  </section>
)

export default async function Project({ params }: Props) {
  const p = getProject((await params).slug)
  if (!p) notFound()

  const i = projects.indexOf(p)
  const prev = projects[(i + projects.length - 1) % projects.length]
  const next = projects[(i + 1) % projects.length]

  return (
    <article>
      {/* Header & Back to Work */}
      <header className="wrap page-top">
        <TLink href="/work" className="ulink back" data-fade>
          <ArrowLeft size={16} /> Back to work
        </TLink>

        <h1 className="disp h-xl dh">
          {p.fullTitle.split(' ').map((w, k) => (
            <L key={k} className="in">{w}&nbsp;</L>
          ))}
        </h1>

        <div className="facts" data-fade>
          <div>
            <span className="meta">Category</span>
            <p>{p.category}</p>
          </div>
          <div>
            <span className="meta">Role</span>
            <p>{p.role}</p>
          </div>
          <div>
            <span className="meta">Stack</span>
            <p>{p.subtitle}</p>
          </div>
        </div>
        <p className="lead" data-fade>{p.summary}</p>

        {(p.githubUrl || p.liveUrl) && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginTop: '24px' }} data-fade>
            {p.githubUrl && (
              <a
                href={p.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ulink"
                data-cursor="Repository"
              >
                View source on GitHub <ArrowUpRight size={16} />
              </a>
            )}
            {p.liveUrl && (
              <a
                href={p.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ulink"
                data-cursor="Live app"
              >
                Open live application <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        )}
      </header>

      {/* Hero visual */}
      <div className="wrap">
        <div className="pimg dhero" data-clip>
          <div className="px" data-parallax>
            <Image src={p.images[0]} alt={p.alt} fill priority sizes="100vw" />
          </div>
        </div>
      </div>

      <Row label="Project overview">
        <p className="big">{p.overview}</p>
      </Row>

      <Row label="Problem statement">
        <p className="big">{p.problem}</p>
      </Row>

      <Row label="Project objectives">
        <ul className="list">
          {p.objectives.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </Row>

      <Row label="Key features">
        <p className="tags">
          {p.features.map((feat) => (
            <span key={feat}>{feat}</span>
          ))}
        </p>
      </Row>

      <Row label="Full-stack architecture">
        <ul className="list">
          {p.architecture.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Row>

      <Row label="My role">
        <p className="big">{p.role}</p>
        <p style={{ color: 'var(--tx2)', marginTop: '8px' }}>{p.roleDetails}</p>
      </Row>

      <Row label="Technologies used">
        <p className="tags">
          {p.tech.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </p>
      </Row>

      <Row label="Implementation notes">
        <ul className="list">
          {p.implementation.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Row>

      <Row label="Key contributions">
        <ul className="list">
          {p.contributions.map((c, idx) => (
            <li key={idx}>
              <strong>0{idx + 1}.</strong> {c}
            </li>
          ))}
        </ul>
      </Row>

      <Row label="Outcome & takeaways">
        <p className="big">{p.results}</p>
        <ul className="list">
          {p.learnings.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </Row>

      {/* Visuals Gallery */}
      <section className="wrap gallery" aria-label="Application showcase visuals">
        {p.images.slice(1).map((src, k) => (
          <div key={src} className="pimg" data-clip>
            <Image
              src={src}
              alt={`${p.title} interface visual ${k + 2}`}
              fill
              sizes="(max-width: 820px) 100vw, 50vw"
            />
          </div>
        ))}
      </section>

      <div className="wrap" style={{ paddingBlock: 'clamp(28px, 4vw, 48px)' }}>
        <TLink href="/work" className="ulink">
          <ArrowLeft size={16} /> Back to all work
        </TLink>
      </div>

      {/* Previous / Next project navigation */}
      <nav className="pn dark" aria-label="Project navigation">
        <TLink href={`/work/${prev.slug}`} data-cursor="Previous project">
          <span className="meta">Previous project</span>
          <span className="disp h-m">
            <ArrowLeft size={22} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '6px' }} />
            {prev.title}
          </span>
        </TLink>
        <TLink href={`/work/${next.slug}`} data-cursor="Next project">
          <span className="meta">Next project</span>
          <span className="disp h-m">
            {next.title} <ArrowUpRight size={28} />
          </span>
        </TLink>
      </nav>
    </article>
  )
}
