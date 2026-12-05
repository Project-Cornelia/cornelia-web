'use client'

import Image from 'next/image'

export default function GetInvolvedHeroSection() {
  return (
    <section className="relative bg-surface-container-low px-gutter pt-36 pb-16 md:pt-44 md:pb-24 overflow-hidden">
      {/* Header image borrowed from the homepage hero carousel, with the title embedded within it */}
      <div className="relative h-[420px] md:h-[560px] rounded-2xl overflow-hidden border border-primary/10 shadow-soft">
        <Image
          src="https://res.cloudinary.com/vbi4em8b/image/upload/v1795744538/Screenshot_From_2026-11-27_07-21-02_jia1tj.png"
          alt="Project Cornelia conversation in progress"
          fill
          sizes="(max-width: 768px) 100vw, 720px"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-neutral-900/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neutral-900/20 to-neutral-900/80" />
        <div className="absolute inset-0 flex items-end p-gutter md:p-12">
          <div className="mb-4 md:mb-6 max-w-2xl">
            <h1 className="font-display-lg text-[clamp(2rem,5vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.02em] text-white mb-4">
              Get Involved
            </h1>
            <p className="font-body-lg text-body-lg leading-relaxed text-neutral-100 max-w-lg">
              Join the transformation. There are many ways to support Project Cornelia — from donating and
              partnering to volunteering and joining our team.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
