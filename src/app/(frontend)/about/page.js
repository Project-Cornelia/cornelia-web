import Header from '@/components/Header'
import Footer from '@/components/Footer'
import AboutHeroSection from '@/components/About/AboutHeroSection'
import WhoWeAreSection from '@/components/About/WhoWeAreSection'
import OurStorySection from '@/components/About/OurStorySection'
import OurMissionSection from '@/components/About/OurMissionSection'
import MembersSection from '@/components/About/MembersSection'
import AccountabilitySection from '@/components/About/AccountabilitySection'

export default function About() {
  return (
    <>
      <Header />
      <main className="bg-surface overflow-x-hidden">
        {/* Header + intro (text embedded within the image) */}
        <AboutHeroSection />

        {/* Who we are */}
        <WhoWeAreSection />

        {/* Our story — scroll-driven */}
        <OurStorySection />

        {/* Our mission */}
        <OurMissionSection />

        {/* Meet the team */}
        <MembersSection />

        {/* Accountability + annual reports */}
        <AccountabilitySection />
      </main>
      <Footer />
    </>
  )
}
