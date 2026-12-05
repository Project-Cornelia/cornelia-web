'use client'

import Link from 'next/link'

export default function DonateAndSponsorSection() {
  return (
    <section className="py-6 md:py-10 px-gutter bg-surface">
      <div className="max-w-7xl mx-auto px-8 md:px-12">

        {/* Donate & Sponsor side by side, pushed apart */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-12 justify-between items-start">
          <div id="donate" className="max-w-2xl p-4 md:p-6 text-left">
            <h2 className="font-headline-sm text-headline-sm md:text-headline-lg text-on-surface mb-3">
              Donate
            </h2>
            <p className="font-body-md text-body-md leading-relaxed text-on-surface-variant mb-5">
              Your compassionate contribution nurtures safety, healing, and independence so women can live
              with dignity and take their place where decisions are made.
            </p>
            <Link
              href="/donations"
              className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-primary text-primary font-label-lg text-label-lg rounded-full hover:bg-primary hover:text-surface transition-colors"
            >
              Donate Now ↗
            </Link>
          </div>

          <div id="sponsor" className="max-w-2xl p-4 md:p-6 text-left md:text-right">
            <h2 className="font-headline-sm text-headline-sm md:text-headline-lg text-on-surface mb-3">
              Sponsor a Case / Project / Journey
            </h2>
            <p className="font-body-md text-body-md leading-relaxed text-on-surface-variant mb-5">
              The women we work with are in constant need of both immediate and long-term support —
              completing their education, enrolling in up-skilling courses, covering rental deposits or
              shelter costs, providing monthly food supplies, paying for therapeutic counselling, or creating
              small moments of joy. Sponsoring a case is a powerful way to walk alongside them.
            </p>
            <Link
              href="mailto:hello@projectcornelia.org"
              className="inline-flex items-center gap-2 px-5 py-2.5 border-2 border-primary text-primary font-label-lg text-label-lg rounded-full hover:bg-primary hover:text-surface transition-colors"
            >
              Be a Co-Traveller ↗
            </Link>
          </div>
        </div>

      </div>
    </section>
  )
}
