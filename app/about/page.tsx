import { portfolioData } from '@/data/portfolio-export'

export default function AboutPage() {
  const { personal, testimonials } = portfolioData

  return (
    <main className="pb-32">
      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-5xl md:text-6xl font-bold mb-8">About Me</h1>
        <div className="prose prose-invert max-w-none">
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            {personal.bio}
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            I started my journey in web development with a passion for building beautiful user interfaces and creating seamless user experiences. Over the years, I&apos;ve worked with startups and enterprises, learning the importance of clean code, performance optimization, and collaborative development.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            When I&apos;m not coding, I enjoy traveling, creating content, and contributing to the open-source community. I believe in continuous learning and sharing knowledge with others.
          </p>
        </div>
      </section>

      {/* Values Section */}
      <section className="max-w-7xl mx-auto px-4 py-20 border-t border-border">
        <h2 className="text-4xl font-bold mb-12">My Core Values</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: 'Quality First',
              description: 'I prioritize code quality, performance, and accessibility in every project.'
            },
            {
              title: 'User Centric Design',
              description: 'Building interfaces that are intuitive and delightful for users.'
            },
            {
              title: 'Continuous Learning',
              description: 'Staying updated with the latest technologies and best practices.'
            },
            {
              title: 'Collaboration',
              description: 'Working effectively with teams and communicating clearly.'
            },
            {
              title: 'Innovation',
              description: 'Always exploring new ideas and approaches to solve problems.'
            },
            {
              title: 'Transparency',
              description: 'Being honest about challenges and open to feedback.'
            },
          ].map((value) => (
            <div key={value.title} className="bg-muted border border-border rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
              <p className="text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="max-w-7xl mx-auto px-4 py-20 border-t border-border">
        <h2 className="text-4xl font-bold mb-4">Trusted by people I&apos;ve worked with</h2>
        <p className="text-muted-foreground mb-12">What others say about working with me</p>
        
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-muted border border-border rounded-lg p-6"
            >
              <p className="text-sm text-muted-foreground mb-4 italic">
                &ldquo;{testimonial.text}&rdquo;
              </p>
              <div>
                <p className="font-semibold text-sm">{testimonial.author}</p>
                <p className="text-xs text-muted-foreground">{testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Fun Facts */}
      <section className="max-w-7xl mx-auto px-4 py-20 border-t border-border">
        <h2 className="text-4xl font-bold mb-12">Fun Facts About Me</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { icon: '🌍', title: 'Traveler', description: 'I love exploring new places and cultures around the world.' },
            { icon: '🎥', title: 'Content Creator', description: 'I create educational content about web development and technology.' },
            { icon: '⚡', title: 'Performance Nerd', description: 'I obsess over page speed and core web vitals.' },
            { icon: '🎨', title: 'Design Enthusiast', description: 'I enjoy the intersection of design and development.' },
            { icon: '📚', title: 'Lifelong Learner', description: 'Always reading and learning new technologies and concepts.' },
            { icon: '🎵', title: 'Music Lover', description: 'Lo-fi beats and ambient music are my coding companions.' },
          ].map((fact) => (
            <div key={fact.title} className="bg-muted border border-border rounded-lg p-6">
              <div className="text-4xl mb-4">{fact.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{fact.title}</h3>
              <p className="text-muted-foreground">{fact.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
