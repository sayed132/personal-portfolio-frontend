import { Mail, Phone, MapPin, Clock } from 'lucide-react'
import ContactForm from '@/components/ContactForm'
import { portfolioData } from '@/data/portfolio-export'

export default function ContactPage() {
  const { personal } = portfolioData

  return (
    <main className="pb-32">
      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">Got a project? Let&apos;s make it real.</h1>
        <p className="text-xl text-muted-foreground mb-12 max-w-2xl">
          I&apos;m always interested in hearing about new projects and opportunities. Let&apos;s collaborate and build something amazing together.
        </p>
      </section>

      {/* Main Content */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold mb-8">Let&apos;s Connect</h2>
            
            {/* Contact Methods */}
            <div className="space-y-6 mb-12">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Email</h3>
                  <a href={`mailto:${personal.email}`} className="text-accent hover:underline">
                    {personal.email}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Response Time</h3>
                  <p className="text-muted-foreground">Usually within 24-48 hours</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Availability</h3>
                  <p className="text-muted-foreground">Available for remote work worldwide</p>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="bg-muted border border-border rounded-lg p-6">
              <h3 className="font-bold mb-4">Follow Me Online</h3>
              <div className="space-y-2">
                <a href="#" className="block text-accent hover:underline text-sm">
                  GitHub Profile
                </a>
                <a href="#" className="block text-accent hover:underline text-sm">
                  LinkedIn
                </a>
                <a href="#" className="block text-accent hover:underline text-sm">
                  Twitter / X
                </a>
                <a href="#" className="block text-accent hover:underline text-sm">
                  YouTube Channel
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-muted border border-border rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-6">Send me a message</h2>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 py-20 border-t border-border">
        <h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: 'What is your typical project timeline?',
              a: 'Project timelines vary based on scope and complexity. Small projects might take 2-4 weeks, while larger ones can take 2-3 months. We can discuss specific timelines during consultation.'
            },
            {
              q: 'Do you work with startups?',
              a: 'Yes! I love working with startups and helping bring innovative ideas to life. I understand the unique challenges of startup development.'
            },
            {
              q: 'What is your process?',
              a: 'I follow a collaborative approach: discovery & planning → design & prototyping → development → testing → deployment. Regular communication throughout ensures alignment.'
            },
            {
              q: 'How do you handle maintenance after launch?',
              a: 'I provide post-launch support including bug fixes, performance monitoring, and updates. We can discuss ongoing maintenance packages based on your needs.'
            },
            {
              q: 'Do you mentor junior developers?',
              a: 'Yes, I do take on mentoring projects and enjoy helping junior developers grow their skills through collaborative work.'
            },
            {
              q: 'What about remote work?',
              a: 'I exclusively work remotely and have experience with distributed teams across different time zones. Great communication and documentation are key.'
            },
          ].map((item, idx) => (
            <div key={idx} className="bg-muted border border-border rounded-lg p-6">
              <h3 className="font-bold mb-2">{item.q}</h3>
              <p className="text-muted-foreground">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
