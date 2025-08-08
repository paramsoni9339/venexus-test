import type React from "react"
import type { Metadata } from "next"
import { Noto_Sans, Roboto, Poppins } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "./components/ThemeProvider"

const notoSans = Noto_Sans({
  subsets: ["latin"],
  variable: "--font-noto-sans",
  display: "swap",
})

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
})

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Venexus Global Capital - Strategic Capital Management",
  description:
    "Hedge fund and asset management company specializing in quantitative strategies, long/short equity, and systematic trading. Based in Hyderabad, India.",
  keywords: "hedge fund, asset management, quantitative trading, long short equity, systematic strategies, India",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${notoSans.variable} ${roboto.variable} ${poppins.variable}`} suppressHydrationWarning>
      <body className="font-roboto antialiased">
        <ThemeProvider defaultTheme="light" storageKey="venexus-ui-theme">
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
