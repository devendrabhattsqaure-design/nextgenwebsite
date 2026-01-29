import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'] })
const geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata = {
  title: 'NextGen SaaS - Build Faster. Scale Smarter.',
  description: 'Empower your business with cutting-edge SaaS solutions designed for modern teams.',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    userScalable: true,
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head />
      <body className={`${geistSans.className} bg-background text-foreground antialiased`}>
        {children}
      </body>
    </html>
  )
}
