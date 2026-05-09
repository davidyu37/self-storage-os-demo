import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Self-Storage OS',
  description: 'The modern operating system for self-storage operators',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="bg-navy-900">
      <body className={`${inter.variable} font-sans bg-navy-900 text-white antialiased`}>
        {children}
      </body>
    </html>
  )
}
