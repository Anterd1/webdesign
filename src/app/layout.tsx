import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'WEB RIUM - Professional Web Development Agency',
  description: 'Transform your business with cutting-edge web solutions. We create stunning, high-performance websites that drive results and exceed expectations.',
  keywords: 'web development, web design, mobile apps, e-commerce, digital agency, web agency',
  authors: [{ name: 'WEB RIUM' }],
  openGraph: {
    title: 'WEB RIUM - Professional Web Development Agency',
    description: 'Transform your business with cutting-edge web solutions. We create stunning, high-performance websites that drive results and exceed expectations.',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  )
}
