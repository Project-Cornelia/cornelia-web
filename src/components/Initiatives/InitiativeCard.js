'use client'

import Image from 'next/image'
import { ArrowRight, X } from 'lucide-react'
import { AspectRatio } from '@/components/ui/aspect-ratio'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from '@/components/ui/item'
import { initiativeStatusStyles } from './initiativeStatusStyles'

const richTextClasses =
  'font-body-md text-base leading-[1.85] text-on-surface [&_a]:text-primary [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:border-primary/30 [&_blockquote]:pl-6 [&_blockquote]:italic [&_h2]:mb-5 [&_h2]:mt-12 [&_h2]:font-headline-md [&_h2]:text-3xl [&_h2]:text-on-surface [&_h3]:mb-4 [&_h3]:mt-9 [&_h3]:font-headline-sm [&_h3]:text-2xl [&_h3]:text-on-surface [&_li]:mb-3 [&_ol]:mb-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-6 [&_strong]:font-semibold [&_strong]:text-on-surface [&_ul]:mb-6 [&_ul]:list-disc [&_ul]:pl-6'

function Badges({ category, status }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="outline">{category}</Badge>
      <Badge variant="ghost" className={initiativeStatusStyles[status] || ''}>{status}</Badge>
    </div>
  )
}

function InitiativeCover({ initiative, ratio = 16 / 10, className = 'rounded-xl' }) {
  const content = initiative.cover ? (
    <Image
      src={initiative.cover}
      alt={initiative.title}
      fill
      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 60vw, 720px"
      className="object-cover transition-transform duration-700 group-hover:scale-[1.025] motion-reduce:transform-none"
    />
  ) : (
    <div className="flex h-full flex-col items-start justify-between bg-surface-container p-6 text-primary md:p-8">
      <span className="font-body-sm text-[11px] font-semibold uppercase tracking-[0.18em] text-primary/65">
        Project Cornelia
      </span>
      <div className="w-full">
        <span className="block font-headline-sm text-xl leading-snug text-primary/75 md:text-2xl">
          {initiative.category || initiative.title}
        </span>
        <span className="mt-3 block h-px w-12 bg-primary/30" />
      </div>
    </div>
  )

  return (
    <AspectRatio ratio={ratio} className={`overflow-hidden bg-surface-container ${className}`}>
      {content}
    </AspectRatio>
  )
}

function monogram(title = '') {
  const words = title.trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return '◆'
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase()
  return (words[0][0] + words[1][0]).toUpperCase()
}

function RowMeta({ initiative, glance }) {
  if (glance.length > 0) {
    return (
      <span className="mt-2 block font-body-sm text-xs text-on-surface-variant/70">
        {glance.slice(0, 3).map((stat) => `${stat.value} ${stat.label}`).join(' · ')}
      </span>
    )
  }
  if (initiative.impact) {
    return (
      <span className="mt-2 block truncate font-body-sm text-xs text-on-surface-variant/70">
        {initiative.impact}
      </span>
    )
  }
  return null
}

function InitiativeRow({ initiative }) {
  const glance = initiative.atAGlance ?? []

  return (
    <div className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center">
      <CollapsibleTrigger asChild>
        <button
          type="button"
          className="group flex min-w-0 flex-1 items-start gap-4 rounded-lg text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
          aria-label={`Read ${initiative.title}`}
        >
          <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-primary/10 bg-primary/5">
            {initiative.cover ? (
              <Image
                src={initiative.cover}
                alt=""
                fill
                sizes="44px"
                className="object-cover"
              />
            ) : (
              <span aria-hidden="true" className="font-headline-sm text-lg font-semibold text-primary/70">
                {monogram(initiative.title)}
              </span>
            )}
          </span>
          <span className="min-w-0 flex-1">
            <Badges category={initiative.category} status={initiative.status} />
            <span className="mt-2.5 block font-headline-sm text-xl leading-snug text-on-surface transition-colors group-hover:text-primary md:text-2xl">
              {initiative.title}
            </span>
            <span className="mt-2 block font-body-sm text-sm leading-6 text-on-surface-variant line-clamp-2">
              {initiative.description}
            </span>
            <RowMeta initiative={initiative} glance={glance} />
          </span>
        </button>
      </CollapsibleTrigger>
      <div className="flex shrink-0 flex-wrap items-center gap-4 pl-[3.75rem] sm:pl-4">
        <CollapsibleTrigger asChild>
          <Button variant="link" className="group/link">
            Read the story
            <ArrowRight aria-hidden="true" className="transition-transform group-hover/link:translate-x-1" />
          </Button>
        </CollapsibleTrigger>
      </div>
    </div>
  )
}

export default function InitiativeCard({ initiative, isExpanded, featured = false, row = false, onToggle }) {
  const cardId = `initiative-${initiative.id}`
  const glance = initiative.atAGlance ?? []

  if (row) {
    return (
      <Collapsible open={isExpanded} onOpenChange={onToggle}>
        <article id={cardId} className="scroll-mt-32">
          {!isExpanded && <InitiativeRow initiative={initiative} />}
          <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down">
            <ExpandedStory initiative={initiative} glance={glance} />
          </CollapsibleContent>
        </article>
      </Collapsible>
    )
  }

  return (
    <Collapsible className={isExpanded ? '' : 'h-full'} open={isExpanded} onOpenChange={onToggle}>
      <article id={cardId} className={`scroll-mt-32 ${isExpanded ? '' : 'h-full'}`}>
        {!isExpanded && (
          <Item className="group h-full flex-col overflow-hidden rounded-xl bg-card shadow-sm transition-shadow duration-300 hover:shadow-soft">
            <ItemMedia>
              <CollapsibleTrigger asChild>
                <button
                  type="button"
                  className="block w-full text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                  aria-label={`Read ${initiative.title}`}
                >
                  <InitiativeCover initiative={initiative} ratio={featured ? 4 / 3 : 16 / 10} className="rounded-none" />
                </button>
              </CollapsibleTrigger>
            </ItemMedia>

            <ItemContent className="flex flex-1 flex-col p-6">
              <Badges category={initiative.category} status={initiative.status} />
              <ItemTitle className={`mt-4 font-headline-md font-medium leading-snug text-on-surface ${featured ? 'text-3xl' : 'text-2xl'}`}>
                {initiative.title}
              </ItemTitle>
              <ItemDescription className={`mt-3 font-body-md text-base leading-relaxed text-on-surface-variant ${featured ? 'line-clamp-5' : 'line-clamp-4'}`}>
                {initiative.description}
              </ItemDescription>

              {glance.length > 0 && (
                <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
                  {glance.slice(0, 2).map((stat, index) => (
                    <div key={`${stat.value}-${index}`}>
                      <dt className="font-body-sm text-xs text-on-surface-variant">{stat.label}</dt>
                      <dd className="mt-0.5 font-headline-sm text-xl font-semibold text-on-surface">{stat.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {glance.length === 0 && initiative.impact && (
                <p className="mt-4 max-w-xl border-l-2 border-primary/30 pl-4 font-body-sm text-sm leading-relaxed text-on-surface-variant">
                  {initiative.impact}
                </p>
              )}

              <ItemActions className="mt-auto pt-5">
                <CollapsibleTrigger asChild>
                  <Button variant="link" className="group/link">
                    Read the story
                    <ArrowRight aria-hidden="true" className="transition-transform group-hover/link:translate-x-1" />
                  </Button>
                </CollapsibleTrigger>
              </ItemActions>
            </ItemContent>
          </Item>
        )}

        <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down">
          <ExpandedStory initiative={initiative} glance={glance} />
        </CollapsibleContent>
      </article>
    </Collapsible>
  )
}

function ExpandedStory({ initiative, glance }) {
  return (
    <div className="py-8">
      <InitiativeCover initiative={initiative} ratio={16 / 9} />

      <header className="mt-8 max-w-4xl">
        <Badges category={initiative.category} status={initiative.status} />
        <h3 className="mt-4 font-headline-lg text-4xl font-medium leading-tight text-on-surface md:text-5xl">
          {initiative.title}
        </h3>
        <p className="mt-5 whitespace-pre-line font-body-md text-lg leading-relaxed text-on-surface-variant">
          {initiative.description}
        </p>
      </header>

      {glance.length > 0 && (
        <dl className="mt-8 grid max-w-4xl grid-cols-2 gap-6 border-y border-primary/15 py-6 sm:grid-cols-4">
          {glance.map((stat, index) => (
            <div key={`${stat.value}-${index}`}>
              <dt className="font-body-sm text-xs leading-relaxed text-on-surface-variant">{stat.label}</dt>
              <dd className="mt-1 font-headline-sm text-2xl font-semibold text-primary">{stat.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {initiative.content && (
        <div className="mt-10 max-w-3xl">
          <div className={richTextClasses} dangerouslySetInnerHTML={{ __html: initiative.content }} />
        </div>
      )}

      {!initiative.content && initiative.fullDescription && (
        <div className="mt-10 max-w-3xl">
          <p className="whitespace-pre-line font-body-md text-base leading-[1.85] text-on-surface">
            {initiative.fullDescription}
          </p>
        </div>
      )}

      {initiative.impact && (
        <div className="mt-10 max-w-3xl border-l-2 border-primary bg-surface-container-low p-6">
          <p className="font-body-sm text-xs font-semibold uppercase tracking-[0.16em] text-primary">Impact</p>
          <p className="mt-2 font-headline-sm text-2xl font-medium leading-snug text-on-surface">
            {initiative.impact}
          </p>
        </div>
      )}

      <CollapsibleTrigger asChild>
        <Button variant="outline" className="mt-10">
          <X aria-hidden="true" />
          Close story
        </Button>
      </CollapsibleTrigger>
    </div>
  )
}
