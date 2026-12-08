'use client'

import dynamic from 'next/dynamic'
import { notFound } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const FlipbookViewer = dynamic(() => import('@/components/PDF/FlipbookViewer'), { ssr: false })

export default function PdfTest() {
  // Test-only fixture: never available in production builds.
  if (process.env.NODE_ENV === 'production') notFound()

  return (
    <>
      <Header />
      <main className="bg-surface px-gutter pt-44 pb-section-padding-desktop">
        <div className="mx-auto max-w-3xl">
          <FlipbookViewer pdfUrl="/sample.pdf" title="Sample document" />
        </div>
      </main>
      <Footer />
    </>
  )
}
