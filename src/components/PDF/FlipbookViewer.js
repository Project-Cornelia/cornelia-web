'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { BookOpen, ChevronLeft, ChevronRight, Download, Maximize2, Minimize2, ScrollText } from 'lucide-react'
import 'react-pdf/dist/Page/TextLayer.css'
import 'react-pdf/dist/Page/AnnotationLayer.css'

pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs'

function PageSkeleton() {
  return <div className="h-[420px] w-full animate-pulse rounded-lg bg-surface-container-high md:h-[540px]" />
}

function LazyPage({ pageNumber, width }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || visible) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '800px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [visible])

  return (
    <div ref={ref}>
      {visible ? (
        <Page
          pageNumber={pageNumber}
          width={width}
          renderTextLayer
          renderAnnotationLayer={false}
          loading={<PageSkeleton />}
          className="overflow-hidden rounded-md shadow-[0_12px_30px_-18px_rgba(47,37,34,0.4)]"
        />
      ) : (
        <PageSkeleton />
      )}
    </div>
  )
}

export default function FlipbookViewer({ pdfUrl, title = 'Document' }) {
  const [numPages, setNumPages] = useState(null)
  const [pageNumber, setPageNumber] = useState(1)
  const [mode, setMode] = useState('flip')
  const [direction, setDirection] = useState(1)
  const [error, setError] = useState(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [viewerFocused, setViewerFocused] = useState(false)

  const stageRef = useRef(null)
  const viewerRef = useRef(null)
  const touchStartRef = useRef(null)
  const reduceMotion = useReducedMotion()

  const [pageWidth, setPageWidth] = useState(760)
  const [stageBox, setStageBox] = useState({ width: 760, height: 0 })
  const [pageAspect, setPageAspect] = useState(1.414)

  useEffect(() => {
    const el = stageRef.current
    if (!el) return undefined
    const measure = () => {
      const styles = getComputedStyle(el)
      const padX = (parseFloat(styles.paddingLeft) || 0) + (parseFloat(styles.paddingRight) || 0)
      const padY = (parseFloat(styles.paddingTop) || 0) + (parseFloat(styles.paddingBottom) || 0)
      setStageBox({
        width: Math.max(el.clientWidth - padX, 280),
        height: Math.max(el.clientHeight - padY, 0),
      })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const widthLimit =
      isFullscreen && mode === 'flip' && stageBox.height > 0
        ? Math.min(stageBox.width, stageBox.height / pageAspect)
        : stageBox.width
    setPageWidth(Math.round(Math.min(Math.max(widthLimit, 280), 820)))
  }, [isFullscreen, mode, stageBox, pageAspect])

  const onPageLoadSuccess = useCallback((page) => {
    if (page?.width && page?.height) {
      const aspect = page.height / page.width
      setPageAspect((prev) => (Math.abs(prev - aspect) > 0.001 ? aspect : prev))
    }
  }, [])

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onFsChange)
    return () => document.removeEventListener('fullscreenchange', onFsChange)
  }, [])

  useEffect(() => {
    const el = viewerRef.current
    if (!el) return undefined
    const onFocusIn = () => setViewerFocused(true)
    const onFocusOut = (event) => {
      if (!el.contains(event.relatedTarget)) setViewerFocused(false)
    }
    el.addEventListener('focusin', onFocusIn)
    el.addEventListener('focusout', onFocusOut)
    return () => {
      el.removeEventListener('focusin', onFocusIn)
      el.removeEventListener('focusout', onFocusOut)
    }
  }, [])

  const onLoadSuccess = useCallback(({ numPages }) => {
    setNumPages(numPages)
  }, [])

  const onLoadError = useCallback(() => {
    setError('This document could not be loaded in the viewer.')
  }, [])

  const goNext = useCallback(() => {
    if (!numPages || pageNumber >= numPages) return
    setDirection(1)
    setPageNumber((p) => p + 1)
  }, [numPages, pageNumber])

  const goPrev = useCallback(() => {
    if (pageNumber <= 1) return
    setDirection(-1)
    setPageNumber((p) => p - 1)
  }, [pageNumber])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (mode !== 'flip') return
      if (!isFullscreen && !viewerFocused) return
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        goNext()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goPrev()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mode, isFullscreen, viewerFocused, goNext, goPrev])

  const onTouchStart = useCallback((event) => {
    if (mode !== 'flip') return
    touchStartRef.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }
  }, [mode])

  const onTouchEnd = useCallback((event) => {
    if (mode !== 'flip' || !touchStartRef.current) return
    const start = touchStartRef.current
    touchStartRef.current = null
    const dx = event.changedTouches[0].clientX - start.x
    const dy = event.changedTouches[0].clientY - start.y
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return
    if (dx < 0) goNext()
    else goPrev()
  }, [mode, goNext, goPrev])

  const toggleFullscreen = useCallback(() => {    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {})
    } else {
      stageRef.current?.requestFullscreen?.().catch(() => {})
    }
  }, [])

  if (error) {
    return (
      <div className="rounded-xl border border-primary/15 bg-card/60 px-6 py-14 text-center">
        <p className="font-body-md text-body-md text-on-surface-variant">{error}</p>
        {pdfUrl && (
          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-label-lg text-label-lg text-surface hover:bg-primary/90"
          >
            Open the PDF in a new tab
          </a>
        )}
      </div>
    )
  }

  const canGoPrev = pageNumber > 1
  const canGoNext = numPages ? pageNumber < numPages : false

  return (
    <div
      ref={viewerRef}
      role="region"
      aria-label={`${title} viewer`}
      aria-keyshortcuts="ArrowLeft ArrowRight"
      tabIndex={0}
      className="overflow-hidden rounded-xl border border-primary/15 bg-card/60 outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
    >
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-primary/10 px-4 py-3 md:px-6">
        <div className="flex rounded-full border border-primary/15 bg-surface p-1" role="group" aria-label="View mode">
          <button
            type="button"
            onClick={() => setMode('flip')}
            aria-pressed={mode === 'flip'}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-label-md text-label-md transition-colors ${
              mode === 'flip' ? 'bg-primary text-surface' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Flipbook
          </button>
          <button
            type="button"
            onClick={() => setMode('read')}
            aria-pressed={mode === 'read'}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-label-md text-label-md transition-colors ${
              mode === 'read' ? 'bg-primary text-surface' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            <ScrollText className="h-4 w-4" aria-hidden="true" />
            Read
          </button>
        </div>

        <div className="flex items-center gap-1">
          {pdfUrl && (
            <a
              href={pdfUrl}
              download
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Download ${title}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-surface hover:text-primary"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'View fullscreen'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-surface hover:text-primary"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" aria-hidden="true" /> : <Maximize2 className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Viewer */}
      <div
        ref={stageRef}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className={`overflow-auto bg-surface-container/40 px-4 py-8 md:px-10 md:py-10 ${
          mode === 'flip' ? 'flex items-center justify-center' : ''
        }`}
      >
        <Document
          file={pdfUrl}
          onLoadSuccess={onLoadSuccess}
          onLoadError={onLoadError}
          loading={<PageSkeleton />}
          error={<PageSkeleton />}
          suspense={false}
        >
          {mode === 'flip' ? (
            <div className="mx-auto grid w-fit [perspective:2000px]">
              <AnimatePresence initial={false} mode="sync" custom={direction}>
                <motion.div
                  key={pageNumber}
                  custom={direction}
                  initial={reduceMotion ? false : { rotateY: direction >= 0 ? 90 : -90, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { rotateY: direction >= 0 ? -90 : 90, opacity: 0 }}
                  transition={reduceMotion ? { duration: 0 } : { duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                  style={{ transformOrigin: direction >= 0 ? 'left center' : 'right center' }}
                  className="col-start-1 row-start-1 w-fit justify-self-center [backface-visibility:hidden] [transform-style:preserve-3d]"
                >
                  <Page
                    pageNumber={pageNumber}
                    width={pageWidth}
                    onLoadSuccess={onPageLoadSuccess}
                    renderTextLayer={false}
                    renderAnnotationLayer={false}
                    loading={<PageSkeleton />}
                    className="overflow-hidden rounded-md shadow-[0_16px_40px_-20px_rgba(47,37,34,0.5)]"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          ) : (
            <div className="mx-auto space-y-6">
              {Array.from({ length: numPages ?? 0 }, (_, i) => (
                <LazyPage key={`page-${i + 1}`} pageNumber={i + 1} width={pageWidth} />
              ))}
            </div>
          )}
        </Document>
      </div>

      {/* Page controls (flip mode) */}
      {mode === 'flip' && numPages ? (
        <div className="flex items-center justify-between gap-4 border-t border-primary/10 px-4 py-3 md:px-6">
          <button
            type="button"
            onClick={goPrev}
            disabled={!canGoPrev}
            aria-label="Previous page"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/15 text-primary transition-colors hover:bg-primary hover:text-surface disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-primary"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="text-center">
            <p aria-live="polite" className="font-body-sm text-sm text-on-surface-variant">
              Page <span className="font-semibold text-on-surface">{pageNumber}</span> of {numPages}
            </p>
            <p className="mt-0.5 hidden text-xs text-on-surface-variant/60 sm:block">
              Use <kbd className="rounded border border-primary/20 px-1 font-mono">←</kbd>{' '}
              <kbd className="rounded border border-primary/20 px-1 font-mono">→</kbd> to turn pages
            </p>
          </div>

          <button
            type="button"
            onClick={goNext}
            disabled={!canGoNext}
            aria-label="Next page"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/15 text-primary transition-colors hover:bg-primary hover:text-surface disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-primary"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  )
}
