'use client'

import { useEffect, useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import GetInvolvedHeroSection from '@/components/GetInvolved/GetInvolvedHeroSection'
import DonateAndSponsorSection from '@/components/GetInvolved/DonateAndSponsorSection'
import PartnershipSection from '@/components/GetInvolved/PartnershipSection'
import OpenPositionsSection from '@/components/GetInvolved/OpenPositionsSection'
import VolunteerSection from '@/components/GetInvolved/VolunteerSection'
import GetInvolvedContactForm from '@/components/GetInvolved/GetInvolvedContactForm'

export default function GetInvolved() {
  return (
    <>
      <Header />
      <main className="bg-surface overflow-x-hidden">
        <GetInvolvedHeroSection />
        <DonateAndSponsorSection />
        <PartnershipSection />
        <OpenPositionsSection />
        <VolunteerSection />
        <GetInvolvedContactForm />
      </main>
      <Footer />
    </>
  )
}
