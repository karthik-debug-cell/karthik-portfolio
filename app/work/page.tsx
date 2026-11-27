import type { Metadata } from 'next'
import L from '@/components/Mask'
import ProjectGrid from '@/components/ProjectGrid'
import { projects } from '@/data/projects'

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Full-stack web applications by Karthik M: LeaveFlow (Employee Leave Management System) and ResumeAI Portal (AI-Powered Resume Screening Platform).',
}

export default function Work() {
  return (
    <section className="wrap page-top">
      <h1 className="disp h-xl"><L>Work</L></h1>
      <p className="lead" data-fade>
        Two full-stack web applications built with React, AngularJS, Node.js, Express.js, PostgreSQL, and MongoDB—featuring REST APIs, role-based JWT authentication, and responsive interfaces.
      </p>
      <ProjectGrid projects={projects} />
    </section>
  )
}
