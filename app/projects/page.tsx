'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Github, ExternalLink } from 'lucide-react'
import { portfolioData } from '@/data/portfolio-export'

type FilterType = 'all' | 'own-products' | 'collaboration-work'

export default function ProjectsPage() {
  const { projects } = portfolioData
  const [filter, setFilter] = useState<FilterType>('all')

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter)

  return (
    <main className="max-w-7xl mx-auto px-4 py-20 pb-32">
      <div className="mb-12">
        <h1 className="text-5xl font-bold mb-4">Projects & Products</h1>
        <p className="text-lg text-muted-foreground">
          A collection of projects I&apos;ve built, from side projects to collaborative work
        </p>
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-4 mb-12 flex-wrap">
        {[
          { value: 'all' as FilterType, label: 'ALL' },
          { value: 'own-products' as FilterType, label: 'OWN PRODUCTS' },
          { value: 'collaboration-work' as FilterType, label: 'COLLABORATION WORK' },
        ].map((btn) => (
          <button
            key={btn.value}
            onClick={() => setFilter(btn.value)}
            className={`px-6 py-2 rounded-lg font-semibold transition-all ${
              filter === btn.value
                ? 'bg-accent text-accent-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80 border border-border'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            id={`${project.id}`}
            className="group bg-muted border border-border rounded-xl overflow-hidden hover:border-accent transition-all duration-300 hover:shadow-xl hover:shadow-accent/20"
          >
            {/* Project Image */}
            <div className="relative h-48 bg-gradient-to-br from-accent via-primary to-accent overflow-hidden">
              <div className="absolute inset-0 opacity-40 group-hover:opacity-60 transition-opacity bg-background/20" />
              <div className="absolute inset-0 flex items-center justify-center text-4xl font-bold text-white/20">
                {project.title.charAt(0)}
              </div>
            </div>

            {/* Project Info */}
            <div className="p-6">
              <h3 className="font-bold text-lg mb-2 group-hover:text-accent transition-colors line-clamp-2">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                {project.description}
              </p>

              {/* Category Badge */}
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-background border border-border rounded-full text-xs font-medium text-muted-foreground">
                  {project.category === 'own-products' ? 'Own Product' : 'Collaboration'}
                </span>
              </div>

              {/* Links */}
              <div className="flex gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-background border border-border rounded-lg hover:border-accent hover:text-accent transition-colors text-sm font-medium"
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                )}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition-opacity text-sm font-medium"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Visit
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">No projects found in this category.</p>
        </div>
      )}
    </main>
  )
}
