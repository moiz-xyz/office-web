import { Cabin, Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { FooterSection, Navbar, AnnouncementBar } from "./components"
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
  metadataBase: new URL("https://www.nexacorex.com"),
  title: {
    default: "NexaCoreX",
    template: `%s - NexaCoreX`,
  },
  description:
    "NexaCoreX is a cutting-edge digital solutions company empowering businesses with innovative web, mobile, and AI-powered technologies. Build smarter, scale faster, and lead the future of digital.",
  alternates: { canonical: "https://www.nexacorex.com" },
  openGraph: {
    siteName: "NexaCoreX",
    type: "website",
    url: "https://www.nexacorex.com",
    title: "NexaCoreX",
    description:
      "Build smarter, scale faster with web, mobile, and AI-powered solutions.",
    images: [
      {
        url: "/Services/UIUX.png",
        width: 1200,
        height: 630,
        alt: "NexaCoreX social image",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@nexacorex",
    creator: "@nexacorex",
    title: "NexaCoreX",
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
            name: "NexaCoreX",
            url: "https://www.nexacorex.com",
            logo: "https://www.nexacorex.com/Icons/logo-icon.png",
            sameAs: [
              "https://www.linkedin.com/company/nexacorex",
              "https://www.instagram.com/nexacorex",
              "https://www.facebook.com/p/Nexa-Core-X-61578912435999",
            ],
          })}
        </Script>
        <AnnouncementBar />
        <Navbar />
        {children}
        <FooterSection />
      </body>
    </html>
  )
}
