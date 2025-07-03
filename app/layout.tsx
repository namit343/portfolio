import './globals.css'
import { JetBrains_Mono } from 'next/font/google'
import { Metadata } from 'next'

const jetBrainsMono = JetBrains_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Namit Dasappanavar - Portfolio',
  description: 'Information Technology Student & Web Developer',
  icons: {
    icon: '/favicon.png',
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={jetBrainsMono.className}>{children}</body>
    </html>
  )
}

