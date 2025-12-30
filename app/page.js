import {
  // Achievements,
  // ContactUs,
  // DeliverTime,
  // FAQs,
  HaveProject,
  HeroSection,
  // MeetOurTeam,
  Portfolio,
  // Reviews,
  Service,
  TrustedClients,
} from "./components"

export const metadata = {
  alternates: { canonical: "https://www.nexacorex.com/" },
}

export default function Pages() {
  return (
    <>
      <HeroSection />
      <TrustedClients />
      <Portfolio />
      {/* <DeliverTime /> */}
      <Service />
      {/* <Achievements /> */}
      {/* <Reviews /> */}
      {/* <MeetOurTeam /> */}
      {/* <FAQs /> */}
      {/* <ContactUs /> */}
      <HaveProject />
    </>
  )
}
