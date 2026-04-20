import { MapPin, Calendar } from 'lucide-react'

export default function TravelPage() {
  const travelStories = [
    {
      id: 1,
      title: 'Backpacking Across Southeast Asia',
      destination: 'Thailand, Vietnam, Cambodia',
      duration: '3 months',
      date: 'January - March 2024',
      description: 'An incredible journey through vibrant cultures, ancient temples, and stunning landscapes.',
      highlights: ['Bangkok Street Food', 'Ha Long Bay Cruise', 'Angkor Wat Sunrise']
    },
    {
      id: 2,
      title: 'Digital Nomad in Bali',
      destination: 'Bali, Indonesia',
      duration: '2 months',
      date: 'October - December 2023',
      description: 'Working remotely while exploring the beautiful island of Bali and connecting with other digital nomads.',
      highlights: ['Rice Terraces', 'Temple Visits', 'Coworking Communities']
    },
    {
      id: 3,
      title: 'European Summer Adventure',
      destination: 'France, Germany, Italy, Spain',
      duration: '6 weeks',
      date: 'June - August 2023',
      description: 'Classic European cities, iconic landmarks, and unforgettable culinary experiences.',
      highlights: ['Paris Museums', 'Swiss Alps', 'Italian Coast']
    },
    {
      id: 4,
      title: 'Exploring Middle East Culture',
      destination: 'Turkey, UAE',
      duration: '3 weeks',
      date: 'April - May 2023',
      description: 'Bridging continents and experiencing diverse cultures in Istanbul and Dubai.',
      highlights: ['Cappadocia Hot Air Balloons', 'Bazaars', 'Modern Architecture']
    },
  ]

  return (
    <main className="max-w-7xl mx-auto px-4 py-20 pb-32">
      <div className="mb-16">
        <h1 className="text-5xl font-bold mb-4">Travel Stories</h1>
        <p className="text-lg text-muted-foreground">
          Documenting my adventures around the world and the places that inspire me
        </p>
      </div>

      {/* Map Section */}
      <div className="bg-linear-to-br from-accent/10 to-primary/10 border border-border rounded-lg p-12 mb-16 text-center">
        <MapPin className="w-16 h-16 mx-auto mb-4 text-accent" />
        <h2 className="text-3xl font-bold mb-4">Countries Visited</h2>
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
          Over 25 countries explored, each with unique stories, cultures, and experiences that shape my perspective on the world.
        </p>
        <div className="flex flex-wrap gap-2 justify-center">
          {['Thailand', 'Vietnam', 'Cambodia', 'Indonesia', 'France', 'Germany', 'Italy', 'Spain', 'Turkey', 'UAE', 'India', 'Japan'].map((country) => (
            <span key={country} className="px-4 py-2 bg-background border border-border rounded-full text-sm font-medium">
              {country}
            </span>
          ))}
        </div>
      </div>

      {/* Travel Stories Grid */}
      <div className="space-y-8">
        {travelStories.map((story) => (
          <div
            key={story.id}
            className="group bg-muted border border-border rounded-lg overflow-hidden hover:border-accent transition-colors"
          >
            <div className="grid md:grid-cols-2 gap-0">
              {/* Left side - Content */}
              <div className="p-8">
                <div className="mb-4">
                  <div className="flex items-center gap-2 text-accent font-semibold text-sm mb-2">
                    <MapPin className="w-4 h-4" />
                    {story.destination}
                  </div>
                  <h3 className="text-2xl font-bold group-hover:text-accent transition-colors">
                    {story.title}
                  </h3>
                </div>

                <p className="text-muted-foreground mb-6">{story.description}</p>

                {/* Duration and Date */}
                <div className="grid grid-cols-2 gap-4 mb-6 py-4 border-y border-border">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Duration</p>
                    <p className="font-semibold">{story.duration}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">When</p>
                    <div className="flex items-center gap-2 font-semibold">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{story.date}</span>
                    </div>
                  </div>
                </div>

                {/* Highlights */}
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide mb-3">Highlights</p>
                  <div className="flex flex-wrap gap-2">
                    {story.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="px-3 py-1 bg-background border border-border rounded-full text-sm"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right side - Image Placeholder */}
              <div className="bg-linear-to-br from-accent via-primary to-accent relative overflow-hidden min-h-96 md:min-h-full flex items-center justify-center">
                <div className="text-center text-white/20">
                  <MapPin className="w-24 h-24 mx-auto mb-4" />
                  <p className="text-sm font-medium">{story.destination}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Call to Action */}
      <section className="border-t border-border mt-16 pt-16">
        <div className="bg-linear-to-r from-accent/20 to-primary/20 border border-border rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Want to travel together?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            If you&apos;re interested in collaborating on travel content or exploring new destinations together, I&apos;d love to hear from you!
          </p>
          <a
            href="mailto:rafsansayed132@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Get In Touch
          </a>
        </div>
      </section>
    </main>
  )
}
