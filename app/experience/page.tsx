import { portfolioData } from '@/data/portfolio-export'

export default function ExperiencePage() {
  const { experience } = portfolioData

  return (
    <main className="max-w-4xl mx-auto px-4 py-20 pb-32">
      <div className="mb-16">
        <h1 className="text-5xl font-bold mb-4">Work Experience</h1>
        <p className="text-lg text-muted-foreground">
          My professional journey and roles in the tech industry
        </p>
      </div>

      {/* Timeline */}
      <div className="space-y-8">
        {experience.map((exp, index) => (
          <div key={exp.id} className="relative">
            {/* Timeline line */}
            {index !== experience.length - 1 && (
              <div className="absolute left-6 top-20 bottom-0 w-0.5 bg-gradient-to-b from-accent to-transparent" />
            )}

            {/* Timeline dot */}
            <div className="flex gap-8">
              <div className="flex flex-col items-center">
                <div className="relative w-12 h-12 rounded-full bg-accent flex items-center justify-center border-4 border-background">
                  <div className="w-3 h-3 rounded-full bg-accent-foreground" />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 pb-8">
                <div className="bg-muted border border-border rounded-lg p-8 hover:border-accent transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-2xl font-bold">{exp.position}</h3>
                      <p className="text-accent font-semibold">{exp.company}</p>
                    </div>
                    <span className="inline-block px-4 py-2 bg-background border border-border rounded-lg text-sm font-medium text-muted-foreground w-fit">
                      {exp.duration}
                    </span>
                  </div>

                  <p className="text-muted-foreground mb-6">{exp.description}</p>

                  {/* Responsibilities */}
                  <div>
                    <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide text-muted-foreground">
                      Key Responsibilities
                    </h4>
                    <ul className="space-y-2">
                      {exp.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Education Section */}
      <section className="border-t border-border mt-16 pt-16">
        <h2 className="text-3xl font-bold mb-8">Education & Certifications</h2>
        <div className="space-y-6">
          {[
            {
              title: 'Advanced Web Development',
              organization: 'FreeCodeCamp',
              year: '2023',
              description: 'Completed advanced training in full-stack web development'
            },
            {
              title: 'React & Next.js Mastery',
              organization: 'Self-Study & Courses',
              year: '2022',
              description: 'Deep dive into React ecosystem and Next.js framework'
            },
            {
              title: 'Web Performance Optimization',
              organization: 'Online Courses',
              year: '2021',
              description: 'Specialized training in Core Web Vitals and performance optimization'
            },
          ].map((edu) => (
            <div key={edu.title} className="bg-muted border border-border rounded-lg p-6">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-lg">{edu.title}</h3>
                  <p className="text-accent font-medium text-sm">{edu.organization}</p>
                </div>
                <span className="text-muted-foreground text-sm">{edu.year}</span>
              </div>
              <p className="text-muted-foreground text-sm">{edu.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline Info */}
      <section className="border-t border-border mt-16 pt-16">
        <h2 className="text-3xl font-bold mb-8">Career Timeline</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              year: '2019',
              title: 'Started My Journey',
              description: 'Began my career as a junior frontend developer'
            },
            {
              year: '2020',
              title: 'Growth & Learning',
              description: 'Expanded skills and took on more complex projects'
            },
            {
              year: '2023',
              title: 'Senior Engineer',
              description: 'Advanced to senior role with leadership responsibilities'
            },
          ].map((milestone) => (
            <div key={milestone.year} className="bg-muted border border-border rounded-lg p-6">
              <div className="text-3xl font-bold text-accent mb-3">{milestone.year}</div>
              <h3 className="font-bold mb-2">{milestone.title}</h3>
              <p className="text-muted-foreground text-sm">{milestone.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
