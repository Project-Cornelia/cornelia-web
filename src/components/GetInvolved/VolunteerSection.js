'use client'

import Link from 'next/link'

export default function VolunteerSection() {
  return (
    <section className="py-section-padding-mobile md:py-section-padding-desktop bg-surface px-gutter" id="volunteer">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10 text-center">
          <h2 className="font-display-lg text-headline-lg md:text-4xl font-medium leading-tight text-on-surface mb-4">
            Volunteer / Intern With Us
          </h2>
          <p className="font-body-lg text-body-lg leading-relaxed text-on-surface-variant max-w-2xl mx-auto">
            Students, activists, professionals, homemakers, and many other wonderful individuals become
            co-travellers in our journey. They work closely with us both in the office and on the ground,
            strengthening our efforts to empower women.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-lg">
          <div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface mb-4">
              What You Gain
            </h3>
            <ul className="space-y-3 text-on-surface-variant font-body-md text-body-md leading-relaxed">
              <li className="flex items-center gap-3">
                <span className="text-primary">▹</span>
                First-hand knowledge of the ground realities that shape decisions, schemes, and policies.
              </li>
              <li className="flex items-center gap-3">
                <span className="text-primary">▹</span>
                A chance to put your skills to meaningful use.
              </li>
              <li className="flex items-center gap-3">
                <span className="text-primary">▹</span>
                Meet and work with courageous women who chose to live with dignity.
              </li>
              <li className="flex items-center gap-3">
                <span className="text-primary">▹</span>
                A letter of acknowledgement by the organisation.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface mb-4">
              Sign Up
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6">
              Be a part of this experience. Fill out the form at the bottom of the page to get started.
            </p>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-primary text-primary font-label-lg text-label-lg rounded-full hover:bg-primary hover:text-surface transition-colors"
            >
              Volunteer Sign-Up ↗
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
