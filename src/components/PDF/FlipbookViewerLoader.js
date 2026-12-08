'use client'

import dynamic from 'next/dynamic'

// Thin client wrapper so the PDF viewer (which needs browser APIs) is only
// loaded on the client and never during server rendering.
const FlipbookViewer = dynamic(() => import('@/components/PDF/FlipbookViewer'), {
  ssr: false,
  loading: () => null,
})

export default FlipbookViewer
