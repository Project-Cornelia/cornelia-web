'use client'

import { motion } from 'motion/react'

const chapters = [
  {
    year: '2021',
    text: 'Started as a student club at Delhi University.',
  },
  {
    year: '2022',
    text:
      'Raised funds for acid attack survivors with Chhanv Foundation; set up libraries in Kashmir with SABIA.',
  },
  {
    year: '2023',
    text: 'Shifted to grassroots work, putting women at the center of decision-making.',
  },
  {
    year: '2024',
    text: 'Became a registered Trust and published The Constitution Land.',
  },
  {
    year: '2025',
    text: 'Presented in Vienna and partnered with Central European University.',
  },
  {
    year: '2026',
    text: 'Opened our virtual chapter in Nepal.',
  },
]

export default function OurStorySection() {
  return (
    <section className="py-section-padding-desktop bg-surface-container-low px-gutter" id="our-story">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-display-lg text-headline-lg md:text-5xl font-medium leading-tight text-on-surface mb-10">
          Our Story
        </h2>

        <div className="space-y-16">
          {chapters.map((chapter, index) => (
            <motion.div
              key={chapter.year}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 24 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="relative pl-12 border-l-2 border-primary/30 pr-4"
            >
              <span
                className="absolute -left-[2px] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary border-4 border-surface-container-low"
                aria-hidden="true"
              />
              <span className="font-display-lg text-headline-lg md:text-3xl font-semibold text-primary italic">
                {chapter.year}
              </span>
              <p className="mt-4 font-display-lg text-body-lg leading-relaxed text-on-surface-variant">
                {chapter.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
