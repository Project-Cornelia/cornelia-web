'use client'

import dynamic from 'next/dynamic'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const FlipbookViewer = dynamic(() => import('@/components/PDF/FlipbookViewer'), { ssr: false })

export default function PdfTest() {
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
