import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Divine Haven',
  description: 'Showcasing innovation, engineering, and creative solutions',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
