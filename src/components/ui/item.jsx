import * as React from 'react'
import { Slot } from 'radix-ui'
import { cn } from '@/lib/utils'
import { Separator } from '@/components/ui/separator'

function ItemGroup({ className, ...props }) {
  return <div role="list" className={cn('flex w-full flex-col', className)} {...props} />
}

function Item({ className, asChild = false, ...props }) {
  const Comp = asChild ? Slot.Root : 'div'
  return <div role="listitem" className="contents"><Comp className={cn('flex w-full', className)} {...props} /></div>
}

function ItemMedia({ className, ...props }) {
  return <div className={cn('shrink-0', className)} {...props} />
}

function ItemContent({ className, ...props }) {
  return <div className={cn('min-w-0 flex-1', className)} {...props} />
}

function ItemTitle({ className, ...props }) {
  return <div className={cn('font-semibold leading-snug text-foreground', className)} {...props} />
}

function ItemDescription({ className, ...props }) {
  return <p className={cn('text-sm leading-relaxed text-muted-foreground', className)} {...props} />
}

function ItemActions({ className, ...props }) {
  return <div className={cn('flex shrink-0 items-center gap-2', className)} {...props} />
}

function ItemSeparator({ className, ...props }) {
  return <Separator className={cn('my-2', className)} {...props} />
}

export { ItemGroup, Item, ItemMedia, ItemContent, ItemTitle, ItemDescription, ItemActions, ItemSeparator }
