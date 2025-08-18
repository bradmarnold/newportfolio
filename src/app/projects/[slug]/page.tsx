import { notFound } from 'next/navigation'
import Tag from '@/components/ui/tag'
import Lightbox from '@/components/ui/lightbox'
import { projects, getProjectBySlug } from '../_data'

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }))
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  
  if (!project) {
    notFound()
  }

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <a 
              href="/newportfolio/projects/" 
              className="text-brand-yellow-600 hover:text-brand-yellow-700 font-medium mb-4 inline-block"
            >
              ← Back to Projects
            </a>
          </div>
          
          {/* Banner Image */}
          <div className="aspect-[3/2] overflow-hidden rounded-2xl border border-gray-200 mb-8">
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Project Info */}
          <div className="mb-8">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4 text-gray-900" style={{ fontFamily: 'Source Serif 4, serif' }}>
              {project.title}
            </h1>
            
            <p className="text-xl text-gray-600 mb-6 leading-relaxed">
              {project.summary}
            </p>
            
            <div className="flex flex-wrap gap-3 mb-6">
              {project.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Role</h3>
                <p className="text-gray-600">{project.roles.join(', ')}</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Tools</h3>
                <p className="text-gray-600">{project.tools.join(', ')}</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Date</h3>
                <p className="text-gray-600">{new Date(project.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</p>
              </div>
            </div>
          </div>
          
          {/* Content */}
          <div className="prose prose-lg max-w-none mb-12">
            <div className="bg-white rounded-2xl shadow-soft border border-gray-200 p-8">
              <h2 className="text-2xl font-semibold mb-4 text-gray-900" style={{ fontFamily: 'Source Serif 4, serif' }}>
                Project Details
              </h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {project.content}
              </p>
            </div>
          </div>
          
          {/* Gallery */}
          {project.gallery && project.gallery.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-semibold mb-6 text-gray-900" style={{ fontFamily: 'Source Serif 4, serif' }}>
                Gallery
              </h2>
              <Lightbox images={project.gallery} alt={project.title} />
            </div>
          )}
          
          {/* Navigation */}
          <div className="flex justify-between items-center pt-8 border-t border-gray-200">
            <a 
              href="/newportfolio/projects/" 
              className="inline-block bg-gray-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2"
            >
              View All Projects
            </a>
            
            <a 
              href="/newportfolio/contact/" 
              className="inline-block bg-brand-yellow text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-brand-yellow-600 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-yellow-600 focus:ring-offset-2"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}