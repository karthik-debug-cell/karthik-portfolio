import type { Metadata } from 'next'
import L from '@/components/Mask'
import { profile, skills } from '@/data/profile'

export const metadata: Metadata = {
  title: 'About',
  description:
    'About Karthik M — Information Technology student and Full Stack Developer working with React, Angular, Node.js, Express.js, MongoDB, and PostgreSQL.',
}

const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <section className="row"><h2 className="meta" data-reveal>{label}</h2><div className="rc" data-reveal>{children}</div></section>
)

export default function About() {
  return (
    <div className="wrap page-top">
      <h1 className="disp h-xl"><L>About</L></h1>
      <p className="disp h-m intro" data-fade>
        I’m Karthik, an Information Technology student focused on full-stack development—building practical web applications, intuitive user interfaces, and reliable backend systems.
      </p>
      <Row label="Career focus">
        <p className="big">{profile.title}</p>
        <p>
          I focus on developing responsive frontend applications with React and Angular, backed by structured Node.js and Express.js REST APIs, JWT authentication, and MongoDB or PostgreSQL databases.
        </p>
      </Row>
      <Row label="Education"><p className="big">{profile.education.degree}</p><p>{profile.education.school}</p></Row>
      <Row label="Technical focus">
        <ul className="list">{profile.interests.map((x) => <li key={x}>{x}</li>)}</ul>
        <p className="tags">{skills.flatMap((s) => s.items).map((t) => <span key={t}>{t}</span>)}</p>
      </Row>
      <Row label="Development goals"><p className="big">{profile.goals}</p></Row>
      <Row label="Experience">{profile.experience.map((e) => <div key={e.role}><p className="big">{e.role}</p><p>{e.note}</p></div>)}</Row>
      <Row label="Certifications"><ul className="list">{profile.certifications.map((c) => <li key={c}>{c}</li>)}</ul></Row>
      <Row label="Achievements"><ul className="list">{profile.achievements.map((a) => <li key={a.title}>{a.title}, {a.note.toLowerCase()}</li>)}</ul></Row>
    </div>
  )
}
