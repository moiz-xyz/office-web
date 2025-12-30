import ServicePageHero from "../components/ServicePage"
import TrustedCompanies from "../components/Service-TrustedClients"
import {
  BrandingIdentity,
  MobileAppDesign,
  Saas,
  UIUXDesign,
  WebDesign,
} from "../components/OfferredServices"
import ServicePortfolio from "../components/Service-Portfolio"
import ServiceSupport from "../components/Service-Support"
import { ContactUs, HaveProject, Reviews } from "../components"
import TestProduct from "../components/Service-TestProduct"

export const metadata = {
  title: "Services",
  description:
    "Discover Nexacorex’s expert software development, mobile app solutions, and digital services tailored to accelerate your business growth. We deliver innovation, performance, and results.",
}

export default function Pages() {
  return (
    <>
      <ServicePageHero />
      {/* <TrustedCompanies /> */}
      <UIUXDesign />
      <WebDesign />
      <MobileAppDesign />
      <BrandingIdentity />
      <Saas />
      {/* <ServicePortfolio /> */}
      <ServiceSupport />
      {/* <Reviews /> */}
      {/* <TestProduct /> */}
      <ContactUs />
    </>
  )
}
