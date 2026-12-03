'use client'

import { useEffect, useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import InitiativesHeroSection from '@/components/Initiatives/InitiativesHeroSection'
import InitiativesGrid from '@/components/Initiatives/InitiativesGrid'
import InitCTA from '@/components/Initiatives/InitCTA'
import { Skeleton } from '@/components/ui/skeleton'

export default function Initiatives() {
  const [initiatives, setInitiatives] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    const fetchInitiatives = async () => {
      try {
        const response = await fetch('/api/frontend/initiatives')
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`)
        }
        const data = await response.json()
        if (!cancelled) setInitiatives(Array.isArray(data) ? data : [])
      } catch (error) {
        console.error('Error loading initiatives:', error)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchInitiatives()

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <>
      <Header />
      <main className="overflow-x-hidden bg-surface">
        <InitiativesHeroSection />

        <section className="mx-auto max-w-7xl px-gutter py-section-padding-mobile md:py-section-padding-desktop">
          {loading ? (
            <div role="status" aria-live="polite">
              <span className="sr-only">Loading initiatives…</span>
              <div aria-hidden="true" className="space-y-10">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-[3fr_2fr]">
                  <div className="rounded-xl bg-card shadow-sm">
                    <Skeleton className="aspect-[4/3] rounded-t-xl" />
                    <div className="space-y-4 p-6">
                      <Skeleton className="h-5 w-32 rounded-full" />
                      <Skeleton className="h-8 w-4/5" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-2/3" />
                      <Skeleton className="h-5 w-28" />
                    </div>
                  </div>
                  <div className="grid grid-rows-2 gap-8">
                    {[1, 2].map((item) => (
                      <div key={item} className="rounded-xl bg-card shadow-sm">
                        <Skeleton className="aspect-[16/10] rounded-t-xl" />
                        <div className="space-y-4 p-6">
                          <Skeleton className="h-5 w-32 rounded-full" />
                          <Skeleton className="h-8 w-4/5" />
                          <Skeleton className="h-4 w-full" />
                          <Skeleton className="h-4 w-2/3" />
                          <Skeleton className="h-5 w-28" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="mb-5 flex items-end justify-between gap-4 border-b border-primary/15 pb-4">
                    <Skeleton className="h-7 w-44" />
                    <Skeleton className="h-4 w-24" />
                  </div>
                  <div className="rounded-xl border border-primary/15 bg-card/60 px-4 md:px-6">
                    {[0, 1, 2].map((item) => (
                      <div key={item} className="flex items-center gap-4 border-b border-primary/10 py-5 last:border-b-0">
                        <Skeleton className="h-11 w-11 shrink-0 rounded-lg" />
                        <div className="min-w-0 flex-1 space-y-3">
                          <Skeleton className="h-3 w-24" />
                          <Skeleton className="h-5 w-2/3" />
                          <Skeleton className="h-3 w-11/12" />
                        </div>
                        <Skeleton className="h-5 w-28 shrink-0" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <InitiativesGrid initiatives={initiatives} />
          )}
        </section>

        <InitCTA />
      </main>
      <Footer />
    </>
  )
}
