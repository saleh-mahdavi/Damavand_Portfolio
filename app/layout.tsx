import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import './fonts/vazir.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Damavand Insurance | مثل کوه پشتتان هستیم',
  description: 'شرکت بیمه دماوند - مثل کوه پشتتان هستیم. تجربه‌ای فراموش‌نشدنی از خدمات بیمه‌ای با تکنولوژی پیشرفته',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fa" dir="rtl" className="scroll-smooth">
      <body className={`${inter.variable} font-vazir antialiased bg-black text-white overflow-x-hidden`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}

