'use client'

export default function GetInvolvedContactForm() {
  const interests = [
    'Donate',
    'Corporate Partnership & CSR',
    'Government & NGO/CSO Partnership',
    'Philanthropy',
    'Sponsor a Case / Project / Journey',
    'Career / Open Position',
    'Volunteer / Intern',
  ]

  return (
    <section
      className="py-section-padding-mobile md:py-section-padding-desktop bg-surface-container-low px-gutter border-t border-primary/10"
      id="contact"
    >
      <div className="max-w-4xl mx-auto">
        <div className="mb-10 text-center">
          <h2 className="font-display-lg text-headline-lg md:text-4xl font-medium leading-tight text-on-surface mb-4">
            Get in Touch
          </h2>
          <p className="font-body-lg text-body-lg leading-relaxed text-on-surface-variant max-w-2xl mx-auto">
            Tell us how you'd like to be involved, and we'll get back to you.
          </p>
        </div>

        <form
          action="/api/frontend/messages"
          method="POST"
          className="space-y-5 rounded-xl border border-primary/10 bg-card p-6 md:p-8"
        >
          <input type="hidden" name="subject" value="Get Involved inquiry" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-on-surface-variant mb-2">
                Name / Organisation Name
              </label>
              <input
                name="name"
                type="text"
                required
                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-on-surface-variant mb-2">
                Email
              </label>
              <input
                name="email"
                type="email"
                required
                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-on-surface-variant mb-2">
              Interested In
            </label>
            <select
              name="interest"
              className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
            >
              <option value="">Select an option</option>
              {interests.map((interest) => (
                <option key={interest} value={interest}>
                  {interest}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-on-surface-variant mb-2">
              Contact Number
            </label>
            <input
              name="phone"
              type="tel"
              className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-on-surface-variant mb-2">
              Social Links
            </label>
            <input
              name="socialLinks"
              type="text"
              placeholder="e.g. LinkedIn, Instagram, website"
              className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-on-surface-variant mb-2">
              Message
            </label>
            <textarea
              name="message"
              rows={4}
              required
              className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
            ></textarea>
          </div>

          <div className="hidden">
            {/* Honeypot field - bots fill it, humans don't */}
            <label className="sr-only">Website</label>
            <input name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <button
            type="submit"
            className="w-full md:w-auto px-8 py-3 bg-primary text-primary-foreground font-label-lg text-label-lg rounded-full hover:bg-primary/90 transition-colors"
          >
            Submit
          </button>

          <p className="mt-4 text-xs text-on-surface-variant/60 text-center">
            By submitting, you agree to be contacted about getting involved with Project Cornelia.
          </p>
        </form>
      </div>
    </section>
  )
}
