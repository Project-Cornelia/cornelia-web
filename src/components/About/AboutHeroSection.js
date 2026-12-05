'use client'

import Image from 'next/image'

export default function AboutHeroSection() {
  return (
    <section className="relative bg-surface-container-low px-gutter pt-36 pb-16 md:pt-44 md:pb-24 overflow-hidden">
      {/* Header image borrowed from the homepage hero carousel, with the title embedded within it */}
      <div className="relative h-[420px] md:h-[560px] rounded-2xl overflow-hidden border border-primary/10 shadow-soft">
        <Image
          src="https://res.cloudinary.com/vbi4em8b/image/upload/v1795744540/Screenshot_From_2026-11-27_07-20-47_hkfl83.png"
          alt="Project Cornelia community gathering"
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
              About Cornelia
            </h1>
            <p className="font-body-lg text-body-lg leading-relaxed text-neutral-100 max-w-lg">
              Making women central to all conversations that matter in a modern democracy.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
