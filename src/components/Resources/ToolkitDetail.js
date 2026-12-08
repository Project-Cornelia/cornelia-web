import { Download } from 'lucide-react'
import FlipbookViewer from '@/components/PDF/FlipbookViewerLoader'

export default function ToolkitDetail({ resource }) {
  const pdf = resource.pdf || resource.downloadUrl

  return (
    <article className="mx-auto max-w-4xl px-gutter pt-20 pb-section-padding-desktop">
      <header className="text-center">
        <p className="font-body-sm text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Toolkit
        </p>
        <h1 className="mt-3 font-headline-lg text-headline-lg-mobile text-on-surface leading-tight tracking-tight md:text-headline-lg">
          {resource.title}
        </h1>
        {resource.description && (
          <p className="mx-auto mt-5 max-w-2xl font-body-md text-body-md leading-relaxed text-on-surface-variant">
            {resource.description}
          </p>
        )}
        {(resource.category || resource.type || resource.year) && (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {resource.category && (
              <span className="rounded-full border border-primary/15 px-3 py-1 font-body-sm text-xs font-semibold uppercase tracking-[0.1em] text-primary">
                {resource.category}
              </span>
            )}
            {resource.type && (
              <span className="rounded-full border border-primary/10 bg-surface-container px-3 py-1 font-body-sm text-xs font-semibold uppercase tracking-[0.1em] text-on-surface-variant">
                {resource.type}
              </span>
            )}
            {resource.year && (
              <span className="rounded-full border border-primary/10 bg-surface-container px-3 py-1 font-body-sm text-xs font-semibold uppercase tracking-[0.1em] text-on-surface-variant">
                {resource.year}
              </span>
            )}
          </div>
        )}
      </header>

      {pdf && (
        <section className="mt-12">
          <FlipbookViewer pdfUrl={pdf} title={resource.title} />
        </section>
      )}

      {resource.downloadUrl && (
        <div className="mt-10 flex justify-center">
          <a
            href={resource.downloadUrl}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 font-label-lg text-label-lg text-surface transition-colors hover:bg-primary/90"
          >
            <Download className="h-5 w-5" aria-hidden="true" />
            Download the toolkit
          </a>
        </div>
      )}
    </article>
  )
}
