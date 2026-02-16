import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CodeSphere 3D - Next-Gen Competitive Coding Platform',
  description: 'A futuristic competitive programming platform with 3D UI, AI tutor, and real-time evaluation',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  )
}
