import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'ISMT College Kathmandu | Your Future Starts Here',
  description: 'Explore study areas, admissions and student life at ISMT College in Kathmandu, Nepal.',
}
export const viewport: Viewport = { themeColor: '#0c3157', colorScheme: 'light' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background"><body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>{children}</body></html>
}
