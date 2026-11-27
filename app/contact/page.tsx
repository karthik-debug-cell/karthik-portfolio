import type { Metadata } from 'next'
import ContactContent from '@/components/ContactContent'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Karthik M — Full Stack Developer specializing in React, Angular, Node.js, and Express.js.',
}

export default function Contact() {
  return <ContactContent />
}
