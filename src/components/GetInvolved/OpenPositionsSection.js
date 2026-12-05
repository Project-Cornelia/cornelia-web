'use client'

import { useEffect, useState } from 'react'
import { Badge } from '@/components/ui/badge'

export default function OpenPositionsSection() {
  const [positions, setPositions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    fetch('/api/frontend/open-positions')
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data) => {
        if (!cancelled) {
          setPositions(Array.isArray(data) ? data : [])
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

  const activePositions = positions.filter((p) => p.status === 'Active')

  return (
    <section className="py-section-padding-mobile md:py-section-padding-desktop bg-surface-container-low px-gutter" id="work">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10 text-center">
          <h2 className="font-display-lg text-headline-lg md:text-4xl font-medium leading-tight text-on-surface mb-4">
            Work With Us
          </h2>
          <p className="font-body-lg text-body-lg leading-relaxed text-on-surface-variant max-w-2xl mx-auto">
            We are a diverse collective of passionate community leaders, social activists, and professionals
            committed to a rights-based, democratic approach.
          </p>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-12 w-3/4 rounded bg-neutral-100 animate-pulse mx-auto" />
            ))}
          </div>
        ) : activePositions.length === 0 ? (
          <div className="text-center py-12">
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-4">
              No open positions at the moment.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant/70 max-w-md mx-auto">
              Don't see a position that matches your profile? Send us your CV and we'll reach out when there's
              an appropriate opening.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {activePositions.map((position) => (
              <div
                key={position.id ?? position.title}
                className="rounded-xl border border-primary/10 bg-card p-5 md:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <Badge variant="outline" className="uppercase tracking-[0.1em]">
                    {position.status}
                  </Badge>
                  <Badge variant="outline">{position.type}</Badge>
                </div>
                <h3 className="font-headline-sm text-headline-sm md:text-headline-md text-on-surface mb-1">
                  {position.title}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mb-3">
                  {position.location}
                </p>
                <p className="font-body-md text-body-md leading-relaxed text-on-surface-variant mb-4">
                  {position.description}
                </p>
                {position.applyLink ? (
                  <a
                    href={position.applyLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-5 py-2 bg-primary text-primary-foreground font-label-sm text-[12px] rounded-full hover:opacity-90 transition-colors"
                  >
                    Apply ↗
                  </a>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
