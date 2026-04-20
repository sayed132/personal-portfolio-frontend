'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { portfolioData } from '@/data/portfolio-export'
import { ScrollReveal } from '@/components/ScrollReveal'
import { motion } from 'framer-motion'
import { TechMarquee } from '@/components/TechMarquee'

export default function Home() {
  const { personal, skills, experience, projects } = portfolioData

  return (
    <main className="pb-32 bg-background">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
        {/* Subtle Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-primary/20 rounded-full blur-[120px] -z-10 animate-pulse" />
        
        <div className="max-w-5xl mx-auto">
          <ScrollReveal delay={0.1}>
            <div className="inline-block px-3 py-1 rounded-full border border-white/10 bg-white/5 mb-8">
              <span className="text-[10px] font-bold tracking-[0.2em] text-neon-cyan uppercase">
                Available for new opportunities
              </span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <h1 className="text-6xl md:text-9xl font-heading font-extrabold tracking-tighter mb-8 leading-[0.9]">
              {personal.name} <span className="text-gray-800">.</span>
            </h1>
          </ScrollReveal>
          
          <ScrollReveal delay={0.3}>
            <div className="flex flex-col md:flex-row md:items-end gap-8 mt-12">
              <p className="text-xl md:text-2xl font-light text-zinc-400 max-w-xl leading-relaxed">
                {personal.title} — {personal.tagline}
              </p>
              
              <div className="flex gap-4">
                <Link
                  href="/projects"
                  className="px-8 py-4 bg-white text-black rounded-full font-bold hover:scale-105 transition-transform flex items-center gap-2"
                >
                  View Work
                </Link>
                <a
                  href={personal.resumeLink}
                  className="px-8 py-4 border border-white/10 rounded-full font-bold hover:bg-white/5 transition-colors"
                >
                  Resume
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase">Scroll</span>
          <div className="w-px h-12 bg-linear-to-b from-white/20 to-transparent" />
        </motion.div>
      </section>

      {/* Skills Section */}
      <section className="max-w-7xl mx-auto px-4 py-32 overflow-hidden">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <h2 className="text-4xl md:text-6xl font-heading font-bold tracking-tight mb-4">Tech Stack</h2>
              <p className="text-zinc-400 text-lg max-w-md">A focused set — chosen for scalability, developer experience, and real-world production use.</p>
            </div>
          </div>
        </ScrollReveal>
        
        <div className="space-y-2">
          <ScrollReveal delay={0.1}>
            <TechMarquee label="Core Frontend" items={skills.core_frontend} speed={30} />
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <TechMarquee label="Styling & UI" items={skills.styling_ui} speed={25} direction="right" />
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <TechMarquee label="Animations" items={skills.animations} speed={20} />
          </ScrollReveal>
          <ScrollReveal delay={0.4}>
            <TechMarquee label="Tools & Workflow" items={skills.tools_workflow} speed={35} direction="right" />
          </ScrollReveal>
          <ScrollReveal delay={0.5}>
            <TechMarquee label="UI Libraries" items={skills.ui_libraries} speed={22} />
          </ScrollReveal>
          <ScrollReveal delay={0.6}>
            <TechMarquee label="Specialized" items={skills.specialized} speed={28} direction="right" />
          </ScrollReveal>
        </div>
      </section>

      {/* Experience Section */}
      <section className="max-w-7xl mx-auto px-4 py-32 border-t border-white/5">
        <ScrollReveal>
          <h2 className="text-4xl md:text-6xl font-heading font-bold tracking-tight mb-16">Experience</h2>
        </ScrollReveal>
        
        <div className="space-y-4">
          {experience.map((exp, idx) => (
            <ScrollReveal key={exp.id} delay={idx * 0.1}>
              <div className="group relative bg-white/2 border border-white/5 rounded-3xl p-8 hover:border-white/20 transition-all duration-500">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-1">{exp.company}</h3>
                    <p className="text-neon-cyan font-medium">{exp.position}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-zinc-500 font-mono text-sm uppercase tracking-widest">{exp.duration}</p>
                  </div>
                </div>
                <div className="mt-8 max-w-3xl">
                  <p className="text-zinc-400 leading-relaxed">{exp.description}</p>
                </div>
                {/* Neon Accent Glow on Hover */}
                <div className="absolute inset-0 bg-neon-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl -z-10 blur-xl" />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section className="max-w-7xl mx-auto px-4 py-32 border-t border-white/5">
        <ScrollReveal>
          <div className="flex items-center justify-between mb-16">
            <h2 className="text-4xl md:text-6xl font-heading font-bold tracking-tight">Projects</h2>
            <Link href="/projects" className="group flex items-center gap-2 text-sm font-bold tracking-widest uppercase text-zinc-500 hover:text-white transition-colors">
              All Projects <div className="w-8 h-px bg-zinc-800 group-hover:w-12 group-hover:bg-neon-cyan transition-all" />
            </Link>
          </div>
        </ScrollReveal>
        
        <div className="grid md:grid-cols-2 gap-8">
          {projects.slice(0, 4).map((project, idx) => (
            <ScrollReveal key={project.id} delay={idx * 0.1}>
              <Link
                href={`/projects#${project.id}`}
                className="group block relative aspect-16/10 bg-white/3 border border-white/10 rounded-4xl overflow-hidden hover:border-neon-cyan/50 transition-all duration-500"
              >
                <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent z-10" />
                <div className="absolute bottom-10 left-10 z-20">
                  <h3 className="text-3xl font-bold mb-2 group-hover:text-neon-cyan transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 max-w-sm line-clamp-2">{project.description}</p>
                </div>
                {/* Decorative Element */}
                <div className="absolute top-10 right-10 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center">
                    <ArrowRight className="w-5 h-5 -rotate-45" />
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-4 py-32 text-center ">
        <ScrollReveal>
          <h2 className="text-5xl md:text-7xl font-heading font-extrabold tracking-tighter mb-8 italic">
            READY TO COLLABORATE?
          </h2>
          <p className="text-xl text-zinc-400 mb-12 max-w-xl mx-auto">
            Let&apos;s build something exceptional together. I&apos;m currently open to new opportunities and projects.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-4 px-12 py-6 bg-neon-cyan text-black rounded-full font-black tracking-widest uppercase hover:scale-110 transition-transform"
          >
            Get In Touch <div className="w-8 h-px bg-black" />
          </Link>
        </ScrollReveal>
      </section>
    </main>
  )
}
