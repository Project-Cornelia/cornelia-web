'use client'

import { useEffect, useRef, useState } from 'react'
import InitiativeCard from './InitiativeCard'
import { ItemGroup } from '@/components/ui/item'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'

export default function InitiativesGrid({ initiatives = [] }) {
  const [expandedId, setExpandedId] = useState(null)
  const scrollTargetRef = useRef(null)

  useEffect(() => {
    if (!scrollTargetRef.current) return
    document
      .getElementById(scrollTargetRef.current)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    scrollTargetRef.current = null
  }, [expandedId])

  useEffect(() => {
    if (expandedId === null) return undefined

    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return
      scrollTargetRef.current = `initiative-${expandedId}`
      setExpandedId(null)
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [expandedId])

  if (initiatives.length === 0) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyMedia aria-hidden="true">◎</EmptyMedia>
          <EmptyTitle>No initiatives yet</EmptyTitle>
          <EmptyDescription>
            No initiatives or events have been published yet.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
  }

  const handleToggle = (id) => {
    scrollTargetRef.current = `initiative-${id}`
    setExpandedId((current) => (current === id ? null : id))
  }

  const renderCard = (initiative, { featured = false } = {}) => {
    const isExpanded = initiative.id === expandedId
    return (
      <div key={initiative.id} className={`h-full ${isExpanded ? 'col-span-full' : ''}`}>
        <InitiativeCard
          initiative={initiative}
          isExpanded={isExpanded}
          featured={featured}
          onToggle={() => handleToggle(initiative.id)}
        />
      </div>
    )
  }

  const renderRow = (initiative) => (
    <li key={initiative.id} className="border-b border-primary/10 last:border-b-0">
      <InitiativeCard
        initiative={initiative}
        isExpanded={initiative.id === expandedId}
        row
        onToggle={() => handleToggle(initiative.id)}
      />
    </li>
  )

  const leadInitiatives = initiatives.slice(0, 3)
  const [featuredInitiative, ...sideInitiatives] = leadInitiatives
  const hasExpandedLead = leadInitiatives.some((initiative) => initiative.id === expandedId)
  const restInitiatives = initiatives.slice(3)

  return (
    <div className="space-y-10">
      {hasExpandedLead ? (
        <ItemGroup className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {leadInitiatives.map((initiative, index) => renderCard(initiative, { featured: index === 0 }))}
        </ItemGroup>
      ) : (
        <ItemGroup className={`grid grid-cols-1 gap-8 ${sideInitiatives.length ? 'md:grid-cols-[3fr_2fr]' : ''}`}>
          {renderCard(featuredInitiative, { featured: true })}
          {sideInitiatives.length > 0 && (
            <div className={`grid h-full gap-8 ${sideInitiatives.length > 1 ? 'grid-rows-2' : ''}`}>
              {sideInitiatives.map((initiative) => renderCard(initiative))}
            </div>
          )}
        </ItemGroup>
      )}

      {restInitiatives.length > 0 && (
        <div>
          <div className="mb-5 flex items-end justify-between gap-4 border-b border-primary/15 pb-4">
            <h3 className="font-headline-md text-headline-sm text-on-surface md:text-headline-md">More initiatives</h3>
            <span className="shrink-0 font-body-sm text-xs text-on-surface-variant">
              {restInitiatives.length} {restInitiatives.length === 1 ? 'initiative' : 'initiatives'}
            </span>
          </div>
          <ul className="rounded-xl border border-primary/15 bg-card/60 px-4 md:px-6">
            {restInitiatives.map(renderRow)}
          </ul>
        </div>
      )}
    </div>
  )
}
