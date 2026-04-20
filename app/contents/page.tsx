import { Youtube, Linkedin, Smartphone } from 'lucide-react'
import Link from 'next/link'

export default function ContentsPage() {
  const contentCategories = [
    {
      id: 1,
      title: 'YouTube Channel',
      description: 'Video tutorials and web development tips',
      icon: Youtube,
      stats: { videos: '150+', subscribers: '50k+' },
      link: 'https://youtube.com/@abusayed',
      color: 'from-red-500 to-red-600'
    },
    {
      id: 2,
      title: 'LinkedIn',
      description: 'Tech insights and career updates',
      icon: Linkedin,
      stats: { posts: '200+', followers: '10k+' },
      link: 'https://linkedin.com/in/abusayed',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 3,
      title: 'Instagram',
      description: 'Behind-the-scenes and daily moments',
      icon: Smartphone,
      stats: { posts: '300+', followers: '25k+' },
      link: 'https://instagram.com/abusayed',
      color: 'from-pink-500 to-purple-600'
    },
  ]

  const recentContent = [
    {
      id: 1,
      title: 'React 18 New Features Explained',
      platform: 'YouTube',
      date: 'March 2024',
      views: '15k',
      category: 'Tutorial'
    },
    {
      id: 2,
      title: 'My Journey from Junior to Senior Developer',
      platform: 'LinkedIn',
      date: 'February 2024',
      views: '8.5k',
      category: 'Career'
    },
    {
      id: 3,
      title: 'Web Performance Tips You Should Know',
      platform: 'YouTube',
      date: 'January 2024',
      views: '22k',
      category: 'Tutorial'
    },
    {
      id: 4,
      title: 'Building Design Systems with React',
      platform: 'YouTube',
      date: 'December 2023',
      views: '18k',
      category: 'Tutorial'
    },
    {
      id: 5,
      title: 'How to Land Your First Dev Job',
      platform: 'LinkedIn',
      date: 'November 2023',
      views: '12k',
      category: 'Career'
    },
    {
      id: 6,
      title: 'TypeScript Best Practices',
      platform: 'YouTube',
      date: 'October 2023',
      views: '25k',
      category: 'Tutorial'
    },
  ]

  return (
    <main className="max-w-7xl mx-auto px-4 py-20 pb-32">
      <div className="mb-16">
        <h1 className="text-5xl font-bold mb-4">Content</h1>
        <p className="text-lg text-muted-foreground">
          Videos, articles, and insights about web development and tech
        </p>
      </div>

      {/* Platform Cards */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8">Where I Create Content</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {contentCategories.map((platform) => {
            const Icon = platform.icon
            return (
              <a
                key={platform.id}
                href={platform.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-muted border border-border rounded-lg overflow-hidden hover:border-accent transition-all"
              >
                <div className={`h-32 bg-linear-to-br ${platform.color} relative overflow-hidden flex items-center justify-center`}>
                  <Icon className="w-16 h-16 text-white/40 group-hover:text-white/60 transition-colors" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">
                    {platform.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">{platform.description}</p>
                  <div className="grid grid-cols-2 gap-4">
                    {Object.entries(platform.stats).map(([key, value]) => (
                      <div key={key}>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                          {key.replace(/([A-Z])/g, ' $1')}
                        </p>
                        <p className="font-bold text-accent">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </a>
            )
          })}
        </div>
      </section>

      {/* Recent Content */}
      <section>
        <h2 className="text-3xl font-bold mb-8">Latest Content</h2>
        <div className="space-y-4">
          {recentContent.map((content) => (
            <div
              key={content.id}
              className="bg-muted border border-border rounded-lg p-6 hover:border-accent transition-colors flex flex-col md:flex-row md:items-center md:justify-between gap-4"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 bg-background border border-border rounded-full text-xs font-bold text-muted-foreground">
                    {content.platform}
                  </span>
                  <span className="px-3 py-1 bg-accent/20 text-accent rounded-full text-xs font-bold">
                    {content.category}
                  </span>
                </div>
                <h3 className="text-lg font-bold mb-2">{content.title}</h3>
                <p className="text-sm text-muted-foreground">{content.views} views</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">{content.date}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="border-t border-border mt-16 pt-16">
        <div className="bg-linear-to-r from-accent/20 to-primary/20 border border-border rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Subscribe & Follow</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Get notified about new content, tutorials, and insights from my journey in web development.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="https://youtube.com/@abusayed"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors"
            >
              Subscribe on YouTube
            </Link>
            <Link
              href="https://linkedin.com/in/abusayed"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
            >
              Follow on LinkedIn
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
