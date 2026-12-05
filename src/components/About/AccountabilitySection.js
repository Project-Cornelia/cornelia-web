'use client'

import { useEffect, useState } from 'react'

export default function AccountabilitySection() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    fetch('/api/frontend/annual-reports')
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data) => {
        if (!cancelled) {
          setReports(Array.isArray(data) ? data : [])
          setLoading(false)
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section className="py-section-padding-mobile md:py-section-padding-desktop bg-surface px-gutter">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10">
          <h2 className="font-display-lg text-headline-lg md:text-4xl font-medium leading-tight text-on-surface mb-4">
            Accountability
          </h2>
          <p className="font-body-lg text-body-lg leading-relaxed text-on-surface-variant max-w-2xl mb-6">
            AINA Foundation is a trust registered in India on 27 March 2024. Our annual impact and financial
            reports are public.
          </p>
        </div>

        <div className="mb-10">
          <h3 className="font-headline-sm text-headline-sm text-on-surface mb-6">
            Annual Reports
          </h3>
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-10 w-3/4 rounded bg-neutral-100 animate-pulse" />
              ))}
            </div>
          ) : reports.length === 0 ? (
            <p className="text-on-surface-variant/60">
              No annual reports published yet.
            </p>
          ) : (
            <div className="space-y-3">
              {reports.map((report) => (
                <a
                  key={report.id ?? report.title}
                  href={report.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between px-6 py-4 rounded-xl border border-primary/10 bg-card hover:border-primary/30 hover:shadow-sm transition-colors"
                >
                  <div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      {report.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-on-surface-variant/60">{report.year}</p>
                  </div>
                  <span className="font-label-sm text-[12px] text-primary">
                    Open PDF ↗
                  </span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
