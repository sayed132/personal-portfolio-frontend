import { Award, Trophy, Star, Zap } from 'lucide-react'

export default function AchievementsPage() {
  const achievements = [
    {
      id: 1,
      icon: Trophy,
      title: 'React Expert',
      description: 'Recognized as a React expert with multiple successful applications in production',
      year: '2023'
    },
    {
      id: 2,
      icon: Star,
      title: 'Open Source Contributor',
      description: 'Contributed to major open-source projects with significant impact',
      year: '2022'
    },
    {
      id: 3,
      icon: Award,
      title: 'Performance Pioneer',
      description: 'Optimized applications reducing load times by 60% on average',
      year: '2023'
    },
    {
      id: 4,
      icon: Zap,
      title: 'Innovation Leader',
      description: 'Led implementation of cutting-edge web technologies in enterprise projects',
      year: '2024'
    },
  ]

  const metrics = [
    { label: 'Projects Completed', value: '50+' },
    { label: 'Lines of Code', value: '100k+' },
    { label: 'Open Source Stars', value: '15k+' },
    { label: 'GitHub Contributions', value: '2000+' },
  ]

  return (
    <main className="max-w-7xl mx-auto px-4 py-20 pb-32">
      <div className="mb-16">
        <h1 className="text-5xl font-bold mb-4">Achievements & Awards</h1>
        <p className="text-lg text-muted-foreground">
          Recognitions and milestones in my career as a frontend engineer
        </p>
      </div>

      {/* Key Metrics */}
      <section className="grid md:grid-cols-4 gap-6 mb-16">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="bg-muted border border-border rounded-lg p-6 text-center hover:border-accent transition-colors"
          >
            <div className="text-4xl font-bold text-accent mb-2">{metric.value}</div>
            <p className="text-muted-foreground text-sm font-medium">{metric.label}</p>
          </div>
        ))}
      </section>

      {/* Achievements Grid */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8">Major Achievements</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {achievements.map((achievement) => {
            const Icon = achievement.icon
            return (
              <div
                key={achievement.id}
                className="bg-muted border border-border rounded-lg p-8 hover:border-accent transition-colors group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center group-hover:bg-accent/30 transition-colors">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <span className="text-sm font-semibold text-muted-foreground">{achievement.year}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{achievement.title}</h3>
                <p className="text-muted-foreground">{achievement.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Skills & Technologies */}
      <section className="border-t border-border pt-16">
        <h2 className="text-3xl font-bold mb-8">Technologies Mastered</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { name: 'React', proficiency: 'Expert' },
            { name: 'Next.js', proficiency: 'Expert' },
            { name: 'TypeScript', proficiency: 'Advanced' },
            { name: 'Tailwind CSS', proficiency: 'Expert' },
            { name: 'Web Performance', proficiency: 'Expert' },
            { name: 'UI/UX Implementation', proficiency: 'Expert' },
            { name: 'Design Systems', proficiency: 'Advanced' },
            { name: 'Accessibility', proficiency: 'Advanced' },
            { name: 'Git & DevOps', proficiency: 'Advanced' },
          ].map((tech) => (
            <div key={tech.name} className="bg-muted border border-border rounded-lg p-4 flex justify-between items-center">
              <span className="font-semibold">{tech.name}</span>
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                tech.proficiency === 'Expert'
                  ? 'bg-accent text-accent-foreground'
                  : 'bg-primary text-primary-foreground'
              }`}>
                {tech.proficiency}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Recognition & Awards */}
      <section className="border-t border-border mt-16 pt-16">
        <h2 className="text-3xl font-bold mb-8">Recognition & Awards</h2>
        <div className="space-y-4">
          {[
            { title: 'Developer of the Month', organization: 'Tech Community', date: 'December 2023' },
            { title: 'Best Open Source Project', organization: 'GitHub Awards', date: 'November 2023' },
            { title: 'Performance Excellence Award', organization: 'Web Masters', date: 'September 2023' },
            { title: 'Rising Star in Tech', organization: 'Tech Innovators', date: 'July 2023' },
            { title: 'Code Quality Champion', organization: 'Dev Standards', date: 'May 2023' },
          ].map((award, idx) => (
            <div key={idx} className="bg-muted border border-border rounded-lg p-6 flex items-center gap-4">
              <div className="w-3 h-3 rounded-full bg-accent flex-shrink-0" />
              <div className="flex-1">
                <h3 className="font-bold">{award.title}</h3>
                <p className="text-sm text-muted-foreground">{award.organization}</p>
              </div>
              <span className="text-sm text-muted-foreground">{award.date}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="border-t border-border mt-16 pt-16">
        <h2 className="text-3xl font-bold mb-8">Certifications</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { name: 'Advanced React', issuer: 'Udemy', date: '2023' },
            { name: 'Web Performance Optimization', issuer: 'Coursera', date: '2023' },
            { name: 'TypeScript Fundamentals', issuer: 'Scrimba', date: '2022' },
            { name: 'Web Accessibility', issuer: 'A11y Project', date: '2022' },
          ].map((cert) => (
            <div key={cert.name} className="bg-muted border border-border rounded-lg p-6">
              <Award className="w-8 h-8 text-accent mb-3" />
              <h3 className="font-bold text-lg mb-1">{cert.name}</h3>
              <p className="text-sm text-muted-foreground mb-2">{cert.issuer}</p>
              <span className="text-xs text-muted-foreground">{cert.date}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
