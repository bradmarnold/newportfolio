'use client'

import { useState } from 'react'
import SectionHeader from '@/components/ui/section-header'
import Card, { CardImage, CardBody } from '@/components/ui/card'
import Tag from '@/components/ui/tag'
import { projects } from './_data'

const allTags = ['All', 'Pattern Design', 'Fabrication', 'Sensors', 'Web Tools', 'Research', 'Sustainability']

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('All')
  
  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.tags.includes(activeFilter))

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <SectionHeader 
          title="All Projects"
          subtitle="Exploring the intersection of traditional craft and modern technology."
        />
        
        {/* Filter Chips */}
        <div className="flex flex-wrap gap-3 mb-12">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveFilter(tag)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === tag
                  ? 'bg-brand-yellow text-gray-900 border border-brand-yellow-600'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-brand-yellow-50 hover:border-brand-yellow-200'
              } focus:outline-none focus:ring-2 focus:ring-brand-yellow-600 focus:ring-offset-2`}
            >
              {tag}
            </button>
          ))}
        </div>
        
        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <Card key={project.slug} href={`/newportfolio/projects/${project.slug}/`}>
              <CardImage src={project.image} alt={project.title} />
              <CardBody>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.summary}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
                <div className="text-sm text-gray-500">
                  <p><strong>Role:</strong> {project.roles.join(', ')}</p>
                  <p><strong>Tools:</strong> {project.tools.join(', ')}</p>
                  <p><strong>Date:</strong> {new Date(project.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</p>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
        
        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No projects found with the selected filter.</p>
          </div>
        )}
      </div>
    </div>
  )
}