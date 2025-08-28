import { ContactUs, DeliverTime, HaveProject } from "../components"
import FaqSection from "../components/Faqs"
import TrustedCompanies from "../components/Service-TrustedClients"
import ServiceDetailPortfolio from "../components/ServiceDeatail-Portfolio"
import WorkProcess from "../components/ServiceDeatail-WorkProcess"
import B2BContent from "../components/ServiceDetail-B2BShop"
import ServiceDetailHero from "../components/ServiceDetail-Hero"
import ServiceOfferd from "../components/ServiceDetail-Services"
import ServiceDetailTestProduct from "../components/ServiceDetail-TestProduct"
import WhyChooseUS from "../components/ServiceDetail-WhychooseUs"

export const metadata = {
  title: "Service Details",
  description:
    "Deep dive into AgentifyLab’s process, work samples, and results. See how we deliver reliable digital products.",
  alternates: { canonical: "https://www.AgentifyLab.com/service-detail" },
}

export default function Pages() {
  return (
    <>
      <ServiceDetailHero />
      <TrustedCompanies />
      <WhyChooseUS />
      <B2BContent />
      <DeliverTime />
      <ServiceOfferd />
      <ServiceDetailPortfolio />
      <WorkProcess />
      <ServiceDetailTestProduct />
      <FaqSection />
      <ContactUs />
      <HaveProject />
    </>
  )
}
