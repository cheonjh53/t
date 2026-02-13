import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  title: "Liquid Glass Dashboard",
  description: "A premium dashboard with Apple Liquid Glass aesthetic",
}

export const viewport: Viewport = {
  themeColor: "#f0f2f5",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased overflow-hidden">
        {children}
      </body>
    </html>
  )
}
