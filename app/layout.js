import { Cabin, Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { FooterSection, Navbar } from "./components"
import Script from "next/script"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const cabin = Cabin({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cabin",
  display: "swap",
})

export const metadata = {
  metadataBase: new URL("https://www.AgentifyLab.com"),
  title: {
    default: "AgentifyLab",
    template: `%s - AgentifyLab`,
  },
  description:
    "AgentifyLab is a cutting-edge digital solutions company empowering businesses with innovative web, mobile, and AI-powered technologies. Build smarter, scale faster, and lead the future of digital.",
  alternates: { canonical: "https://www.AgentifyLab.com" },
  openGraph: {
    siteName: "AgentifyLab",
    type: "website",
    url: "https://www.AgentifyLab.com",
    title: "AgentifyLab",
    description:
      "Build smarter, scale faster with web, mobile, and AI-powered solutions.",
    images: [
      {
        url: "/Services/UIUX.png",
        width: 1200,
        height: 630,
        alt: "AgentifyLab social image",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@AgentifyLab",
    creator: "@AgentifyLab",
    title: "AgentifyLab",
    description:
      "Build smarter, scale faster with web, mobile, and AI-powered solutions.",
    images: ["/Services/UIUX.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
  robots: {
    follow: true,
    index: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${cabin.variable} antialiased`}
      >
        <Script
          id="ld-org"
          type="application/ld+json"
          strategy="afterInteractive"
        >
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "AgentifyLab",
            url: "https://www.AgentifyLab.com",
            logo: "https://www.AgentifyLab.com/Icons/logo-icon.png",
            // sameAs: [
            //   "https://instagram.com/yourhandle",
            //   "https://www.linkedin.com/company/yourcompany",
            //   "https://x.com/yourhandle",
            // ],
          })}
        </Script>
        <Navbar />
        {children}
        <FooterSection />
      </body>
    </html>
  )
}
