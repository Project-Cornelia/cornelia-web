'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

export default function ParallaxImage({ src, alt, className = '', sizes = '50vw', priority = false }) {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [-24, 24])
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, 1.02])
  const blur = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [5, 0, 0, 4])
  const filter = useTransform(blur, (value) => `blur(${value}px)`)
  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.35, 0.65, 1],
    [
      'inset(5% 3% 5% 3%)',
      'inset(0% 0% 0% 0%)',
      'inset(0% 0% 0% 0%)',
      'inset(4% 2% 4% 2%)',
    ],
  )

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        className="absolute inset-x-0 top-0 -bottom-10"
        style={reduceMotion ? { y: 0 } : { y, scale, filter, clipPath }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover object-top"
        />
      </motion.div>
    </div>
  )
}
