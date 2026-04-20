import { portfolioData } from '@/data/portfolio-export'
import { ScrollReveal } from '@/components/ScrollReveal'
import { TechMarquee } from '@/components/TechMarquee'

export default function SkillsPage() {
  const { skills } = portfolioData

  return (
    <main className="max-w-7xl mx-auto px-4 py-20 pb-32 overflow-hidden">
      <div className="mb-12 text-center md:text-left">
        <ScrollReveal>
          <h1 className="text-5xl md:text-7xl font-heading font-bold mb-4 tracking-tight">Skills & Expertise</h1>
          <p className="text-xl text-zinc-400 max-w-2xl">
            A comprehensive overview of the modern web technologies and frameworks I use to bring ideas to life.
          </p>
        </ScrollReveal>
      </div>

      {/* Core Skills - Marquee Style */}
      <section className="mb-32">
        <ScrollReveal>
          <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-neon-cyan mb-12">Core Technical Stack</h2>
        </ScrollReveal>
        
        <div className="space-y-4">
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

      {/* Service Categories */}
      <section className="border-t border-border pt-16">
        <h2 className="text-3xl font-bold mb-8">What I Build For You</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.categories.map((category) => (
            <div
              key={category.name}
              className="bg-linear-to-br from-accent/10 to-primary/10 border border-border rounded-lg p-8 hover:border-accent transition-colors group"
            >
              <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center mb-4 group-hover:bg-accent/30 transition-colors">
                <div className="w-6 h-6 bg-accent rounded-full" />
              </div>
              <h3 className="text-lg font-bold mb-3">{category.name}</h3>
              <p className="text-muted-foreground text-sm">{category.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Proficiency Levels */}
      <section className="border-t border-border pt-16 mt-16">
        <h2 className="text-3xl font-bold mb-8">Proficiency Levels</h2>
        <div className="space-y-6 max-w-2xl">
          {[
            { skill: 'React & Next.js', level: 95 },
            { skill: 'Frontend Performance', level: 90 },
            { skill: 'UI/UX Design Implementation', level: 85 },
            { skill: 'TypeScript', level: 90 },
            { skill: 'Responsive Design', level: 95 },
            { skill: 'CSS & Tailwind', level: 95 },
            { skill: 'Web Accessibility', level: 85 },
            { skill: 'Git & Version Control', level: 90 },
          ].map((item) => (
            <div key={item.skill}>
              <div className="flex justify-between mb-2">
                <span className="font-semibold">{item.skill}</span>
                <span className="text-muted-foreground text-sm">{item.level}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2 overflow-hidden border border-border">
                <div
                  className="h-full bg-linear-to-r from-accent to-primary rounded-full transition-all duration-500"
                  style={{ width: `${item.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Learning & Growth */}
      <section className="border-t border-border pt-16 mt-16">
        <h2 className="text-3xl font-bold mb-8">Currently Learning</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { title: 'AI Integration', description: 'Exploring AI APIs and LLM integration in web applications' },
            { title: 'Web3 & Blockchain', description: 'Learning about decentralized web technologies' },
            { title: 'Advanced Performance', description: 'Deep diving into Core Web Vitals and optimization' },
            { title: 'Backend Development', description: 'Expanding skills in Node.js and database design' },
          ].map((item) => (
            <div key={item.title} className="bg-muted border border-border rounded-lg p-6">
              <h3 className="font-bold mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
