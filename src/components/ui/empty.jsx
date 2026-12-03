import { cn } from '@/lib/utils'

function Empty({ className, ...props }) {
  return (
    <div
      className={cn('flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-primary/20 px-6 py-14 text-center', className)}
      {...props}
    />
  )
}

function EmptyHeader({ className, ...props }) {
  return <div className={cn('flex max-w-md flex-col items-center gap-3', className)} {...props} />
}

function EmptyMedia({ className, ...props }) {
  return <div className={cn('flex h-12 w-12 items-center justify-center rounded-full bg-primary/5 text-2xl text-primary', className)} {...props} />
}

function EmptyTitle({ className, ...props }) {
  return <h3 className={cn('font-headline-sm text-2xl text-on-surface', className)} {...props} />
}

function EmptyDescription({ className, ...props }) {
  return <p className={cn('font-body-md text-base leading-relaxed text-on-surface-variant', className)} {...props} />
}

function EmptyContent({ className, ...props }) {
  return <div className={cn('mt-4 flex items-center justify-center gap-3', className)} {...props} />
}

export { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyContent, EmptyMedia }
