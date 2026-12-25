import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Divine Haven',
  description: 'A cozy family hub',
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
