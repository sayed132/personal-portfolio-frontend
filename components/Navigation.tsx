'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { Home, User, Code, Briefcase, FolderOpen, BookOpen, MapPin, Newspaper, Trophy } from 'lucide-react'

const navigationItems = [
  { href: '/', label: 'HOME', icon: Home },
  { href: '/about', label: 'ABOUT', icon: User },
  { href: '/skills', label: 'SKILLS', icon: Code },
  { href: '/experience', label: 'EXPERIENCE', icon: Briefcase },
  { href: '/projects', label: 'PROJECTS', icon: FolderOpen },
  { href: '/blog', label: 'BLOG', icon: Newspaper },
]

export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <motion.div 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'backOut' }}
        className="flex items-center gap-1 p-1.5 bg-black/50 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl"
      >
        {navigationItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative px-4 py-2 rounded-xl transition-all duration-300 group overflow-hidden ${
                isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-pill"
                  className="absolute inset-0 bg-white/10 rounded-xl"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10 text-[11px] font-bold tracking-widest font-heading uppercase">
                {item.label}
              </span>
              <div className="absolute bottom-0 left-0 w-full h-px bg-neon-cyan scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </Link>
          )
        })}
      </motion.div>
    </nav>
  )
}
