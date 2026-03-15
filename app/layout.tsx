// import type React from "react"
// import type { Metadata } from "next"
// import { Montserrat, Open_Sans } from "next/font/google"
// import "./globals.css"

// const montserrat = Montserrat({
//   subsets: ["latin"],
//   display: "swap",
//   variable: "--font-montserrat",
// })

// const openSans = Open_Sans({
//   subsets: ["latin"],
//   display: "swap",
//   variable: "--font-open-sans",
// })

// export const metadata: Metadata = {
//   title: "JestSpeaks - Indian Sign Language Detection",
//   description: "Real-time AI-powered detection and translation of Indian Sign Language gestures",
//   generator: "v0.app",
// }

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode
// }>) {
//   return (
//     <html lang="en" className={`${montserrat.variable} ${openSans.variable} antialiased`}>
//       <body>{children}</body>
//     </html>
//   )
// }

import type React from "react"
import type { Metadata } from "next"
import { Montserrat, Open_Sans } from "next/font/google"
import "./globals.css"

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
})

const openSans = Open_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-open-sans",
})

export const metadata: Metadata = {
  title: "JestSpeaks - Indian Sign Language Detection",
  description: "Real-time AI-powered detection and translation of Indian Sign Language gestures",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${openSans.variable} antialiased`}
    >
      <body className="min-h-screen w-full overflow-x-hidden bg-white">
        {children}
      </body>
    </html>
  )
}