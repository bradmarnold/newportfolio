import SectionHeader from '@/components/ui/section-header'
import Card, { CardImage, CardBody } from '@/components/ui/card'
import Tag from '@/components/ui/tag'
import { projects } from './projects/_data'

export default function Home() {
  const featuredProjects = projects.slice(0, 3)

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 hero-bg">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 text-gray-900" style={{ fontFamily: 'Source Serif 4, serif' }}>
            Designer, maker, educator.
          </h1>
          <p className="text-xl lg:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Heritage craft meets sustainable engineering.
          </p>
          <a 
            href="/newportfolio/projects/" 
            className="inline-block bg-brand-yellow text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-brand-yellow-600 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-yellow-600 focus:ring-offset-2"
          >
            Explore My Work
          </a>
        </div>
      </section>

      {/* What I Do */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-soft border border-gray-200 p-8 max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 leading-relaxed">
              I teach, design, and build. I blend traditional garment craftsmanship with modern digital fabrication and sustainable systems engineering.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <SectionHeader 
            title="Featured Projects"
            subtitle="A selection of recent work combining heritage techniques with modern tools."
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <Card key={project.slug} href={`/newportfolio/projects/${project.slug}/`}>
                <CardImage src={project.image} alt={project.title} />
                <CardBody>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.summary}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <a 
              href="/newportfolio/projects/" 
              className="inline-block bg-gray-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2"
            >
              View All Projects
            </a>
          </div>
        </div>
      </section>

      {/* Sustainability Callout */}
      <section className="py-16 bg-gradient-to-r from-brand-yellow-50 to-yellow-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-gray-900" style={{ fontFamily: 'Source Serif 4, serif' }}>
              Sustainable by Design
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              Every project prioritizes waste reduction, longevity, and educational value. From laser-nested denim patterns to closed-loop aquaponics systems, I focus on solutions that benefit both makers and the environment.
            </p>
            <a 
              href="/newportfolio/about/" 
              className="inline-block bg-brand-yellow text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-brand-yellow-600 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-yellow-600 focus:ring-offset-2"
            >
              Learn More About My Approach
            </a>
          </div>
        </div>
      </section>

      {/* Teaching CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="bg-gray-900 rounded-2xl p-8 lg:p-12 text-center text-white">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6" style={{ fontFamily: 'Source Serif 4, serif' }}>
              Learn Pattern Making
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Interactive lessons and practice exercises for digital pattern drafting. From measurements to finished patterns.
            </p>
            <a 
              href="/newportfolio/teaching/" 
              className="inline-block bg-brand-yellow text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-brand-yellow-600 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-yellow-600 focus:ring-offset-2"
            >
              Start Learning
            </a>
          </div>
        </div>
      </section>
    </>
  )
}