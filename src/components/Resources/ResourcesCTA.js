'use client'

export default function ResourcesCTA() {
  return (
    <section className="py-8 md:py-12 px-gutter">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="font-headline-md text-headline-sm md:text-headline-lg text-on-surface mb-3">
          Can't Find What You're Looking For?
        </h2>
        <div className="w-8 h-1 bg-primary mx-auto mb-4 md:mb-6"></div>
        <p className="font-body-sm text-body-sm text-on-surface-variant mb-6 md:mb-8 max-w-2xl mx-auto">
          Get in touch with our team. We're always developing new resources and would love to hear what you need.
        </p>
        <a
          href="mailto:hello@projectcornelia.org"
          className="inline-block px-6 py-2 bg-primary text-surface font-label-lg text-label-lg rounded-full hover:opacity-90 transition-all duration-300 active:scale-95 shadow-sm"
        >
          Contact Us
        </a>
      </div>
    </section>
  )
}
