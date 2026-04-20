'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface TechItem {
  name: string
  icon?: ReactNode
}

interface TechMarqueeProps {
  label: string
  items: TechItem[]
  direction?: 'left' | 'right'
  speed?: number
}

export const TechMarquee = ({ 
  label, 
  items, 
  direction = 'left', 
  speed = 20 
}: TechMarqueeProps) => {
  // Triple the items to ensure coverage and smooth looping
  const duplicatedItems = [...items, ...items, ...items]

  return (
    <div className="flex items-center group bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden mb-4">
      {/* Label */}
      <div className="flex-shrink-0 w-32 md:w-48 px-6 py-8 border-r border-white/5 bg-black/20 z-10">
        <span className="text-[10px] font-black tracking-[0.2em] text-zinc-500 uppercase">
          {label}
        </span>
      </div>

      {/* Marquee Container */}
      <div className="flex-1 overflow-hidden relative py-8">
        <motion.div
          className="flex whitespace-nowrap gap-4 px-4"
          animate={{
            x: direction === 'left' ? ['0%', '-33.33%'] : ['-33.33%', '0%'],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: 'loop',
              duration: speed,
              ease: 'linear',
            },
          }}
          style={{ width: 'fit-content' }}
        >
          {duplicatedItems.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="inline-flex items-center gap-3 px-5 py-2.5 bg-white/5 border border-white/5 rounded-full hover:bg-white/10 hover:border-white/20 hover:scale-105 transition-all duration-300 cursor-default"
            >
              {item.icon && <span className="text-lg">{item.icon}</span>}
              <span className="text-sm font-semibold tracking-tight text-zinc-300">
                {item.name}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Gradient Overlays for smooth fading at edges */}
        <div className="absolute inset-y-0 left-0 w-20 bg-linear-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-20 bg-linear-to-l from-background to-transparent z-10 pointer-events-none" />
      </div>
    </div>
  )
}
