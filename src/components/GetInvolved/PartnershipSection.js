'use client'

const partnerships = [
  {
    title: 'Corporate Partnership & CSR',
    description:
      "URJA's mission is aligned to the United Nations' Sustainable Development Goals — gender equality, quality education, reduced inequality, and peace, justice, and strong institutions. We welcome associations with Indian and international companies for their CSR programs. We help you get started, from setting up the campaign page to sharing stories of the journeys and milestones along the way.",
    contact: 'hello@projectcornelia.org',
  },
  {
    title: 'Philanthropy',
    description:
      'Your foundation and philanthropic support empower women with essential services, fundamental rights, and opportunities. Together, we build gender-transformative systems and responsive communities, advance equality and justice, and unlock their full potential.',
    contact: 'hello@projectcornelia.org',
  },
  {
    title: 'Government & NGO/CSO Partnerships',
    description:
      'We believe collaboration between government and non-governmental organisations drives sustainable change. Partnering with us supports individuals and communities in need and promotes justice, equality, and opportunity.',
    contact: 'hello@projectcornelia.org',
  },
]

export default function PartnershipSection() {
  return (
    <section className="py-section-padding-mobile md:py-section-padding-desktop bg-surface-container-low px-gutter" id="partner">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10 text-center">
          <h2 className="font-display-lg text-headline-lg md:text-4xl font-medium leading-tight text-on-surface mb-4">
            Partner With Us
          </h2>
          <p className="font-body-lg text-body-lg leading-relaxed text-on-surface-variant max-w-2xl mx-auto">
            Collaborate with Project Cornelia to advance women's voices in democratic discourse.
          </p>
        </div>

        <div className="space-y-8">
          {partnerships.map((partnership, index) => (
            <div
              key={partnership.title}
              className="rounded-xl border border-primary/10 bg-card p-6 md:p-8"
            >
              <h3 className="font-headline-sm text-headline-sm md:text-headline-md text-on-surface mb-3">
                {partnership.title}
              </h3>
              <p className="font-body-md text-body-md leading-relaxed text-on-surface-variant mb-4">
                {partnership.description}
              </p>
              <a
                href={`mailto:${partnership.contact}`}
                className="inline-flex items-center gap-1 px-5 py-2 bg-primary text-primary-foreground font-label-sm text-[12px] rounded-full hover:opacity-90 transition-colors"
              >
                Contact us at {partnership.contact} ↗
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
