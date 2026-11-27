import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/inter'
import 'lenis/dist/lenis.css'
import './globals.css'
import Shell from '@/components/Shell'

const title = 'Karthik M | Full Stack Developer'
const desc =
  'Full Stack Developer specializing in React, Angular, Node.js, and Express.js. Explore my web applications, development projects, and technical skills.'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: { default: title, template: '%s | Karthik M' },
  description: desc,
  keywords: [
    'Karthik M',
    'Full Stack Developer',
    'React Developer',
    'Angular Developer',
    'Node.js',
    'Express.js',
    'PostgreSQL',
    'MongoDB',
    'REST API',
    'Web Applications',
  ],
  openGraph: {
    title,
    description: desc,
    type: 'website',
    images: [{ url: '/og.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: desc,
  },
}
export const viewport: Viewport = { themeColor: '#F5F4F0' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"><body><Shell>{children}</Shell></body></html>
  )
}
