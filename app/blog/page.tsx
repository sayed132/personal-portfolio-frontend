import Link from 'next/link'
import { Calendar, ArrowRight } from 'lucide-react'

export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      title: 'Building High-Performance React Applications',
      excerpt: 'Learn techniques and best practices for optimizing React app performance and rendering efficiency.',
      date: 'March 15, 2024',
      category: 'React',
      readTime: '8 min read'
    },
    {
      id: 2,
      title: 'Modern CSS: Grid and Flexbox Deep Dive',
      excerpt: 'Master modern CSS layout techniques with practical examples and common patterns.',
      date: 'March 10, 2024',
      category: 'CSS',
      readTime: '10 min read'
    },
    {
      id: 3,
      title: 'TypeScript Tips for Better Code Quality',
      excerpt: 'Advanced TypeScript patterns and techniques to write more maintainable and type-safe code.',
      date: 'March 5, 2024',
      category: 'TypeScript',
      readTime: '6 min read'
    },
    {
      id: 4,
      title: 'Understanding Next.js Server Components',
      excerpt: 'Dive deep into Next.js server components and how they can improve your application performance.',
      date: 'February 28, 2024',
      category: 'Next.js',
      readTime: '12 min read'
    },
    {
      id: 5,
      title: 'Web Accessibility: Making Your Site Inclusive',
      excerpt: 'Essential tips and practices for building accessible web applications for all users.',
      date: 'February 20, 2024',
      category: 'Accessibility',
      readTime: '9 min read'
    },
    {
      id: 6,
      title: 'My Journey Building an Open Source Library',
      excerpt: 'Lessons learned from creating and maintaining a popular open-source React component library.',
      date: 'February 15, 2024',
      category: 'Open Source',
      readTime: '7 min read'
    },
  ]

  return (
    <main className="max-w-5xl mx-auto px-4 py-20 pb-32">
      <div className="mb-16">
        <h1 className="text-5xl font-bold mb-4">Blog</h1>
        <p className="text-lg text-muted-foreground">
          Articles about web development, design, and my experiences building on the web
        </p>
      </div>

      {/* Featured Post */}
      <div className="mb-16 bg-gradient-to-br from-accent/10 to-primary/10 border border-border rounded-lg p-8">
        <span className="inline-block px-4 py-1 bg-accent text-accent-foreground rounded-full text-xs font-bold mb-4">
          Latest Post
        </span>
        <h2 className="text-3xl font-bold mb-4">Building High-Performance React Applications</h2>
        <p className="text-muted-foreground mb-6">
          Learn techniques and best practices for optimizing React app performance, rendering efficiency, and creating lightning-fast applications.
        </p>
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            March 15, 2024
          </div>
          <span>8 min read</span>
        </div>
        <Link
          href="#"
          className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity"
        >
          Read Article <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* All Posts */}
      <div>
        <h2 className="text-2xl font-bold mb-8">All Articles</h2>
        <div className="space-y-4">
          {blogPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.id}`}
              className="block bg-muted border border-border rounded-lg p-6 hover:border-accent transition-colors group"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="inline-block px-3 py-1 bg-background border border-border rounded-full text-xs font-medium text-muted-foreground">
                      {post.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{post.excerpt}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground whitespace-nowrap">{post.date}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
