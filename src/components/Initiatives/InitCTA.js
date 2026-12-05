'use client'

export default function InitCTA() {
  return (
    <section className="bg-black text-white py-8 md:py-12 px-gutter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-headline-md text-2xl md:text-3xl font-medium mb-4 md:mb-6">
          Support Our Work
        </h2>
        <p className="font-body-md text-base text-gray-300 mb-6 md:mb-8 max-w-2xl mx-auto">
          Your support helps us amplify women's voices and create systemic change through law and policy.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="https://milaap.org/fundraisers/plc-ahaana-againstacid"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 bg-white text-black rounded hover:bg-gray-200 transition-colors font-semibold text-sm sm:text-base"
          >
            Donate Now
          </a>
          <a
            href="https://forms.gle/auEAXJ96GoRzLPmr9"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 border-2 border-white text-white rounded hover:bg-white hover:text-black transition-colors font-semibold text-sm sm:text-base"
          >
            Join Us
          </a>
        </div>
      </div>
    </section>
  )
}
