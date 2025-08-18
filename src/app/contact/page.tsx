import SectionHeader from '@/components/ui/section-header'

export default function ContactPage() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <SectionHeader 
          title="Contact"
          subtitle="Get in touch about projects, collaboration, or the volunteer program."
        />
        
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-soft border border-gray-200 p-8 text-center">
            <div className="mb-8">
              <div className="w-16 h-16 bg-brand-yellow rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.89a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-2xl font-semibold mb-2 text-gray-900" style={{ fontFamily: 'Source Serif 4, serif' }}>
                Let's Connect
              </h2>
              <p className="text-gray-600">
                I'd love to hear about your project ideas, answer questions about pattern making, 
                or discuss potential collaborations.
              </p>
            </div>
            
            <div className="space-y-6">
              <a 
                href="mailto:bradfordm.arnold@gmail.com"
                className="block bg-brand-yellow text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-brand-yellow-600 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-yellow-600 focus:ring-offset-2"
              >
                bradfordm.arnold@gmail.com
              </a>
              
              <div className="text-sm text-gray-600 space-y-2">
                <p><strong>Teaching inquiries:</strong> UTA Fab Lab volunteer program</p>
                <p><strong>Project collaboration:</strong> Sustainable making, pattern design</p>
                <p><strong>Technical questions:</strong> Digital pattern drafting, laser cutting</p>
              </div>
            </div>
          </div>
          
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Response Time</h3>
              <p className="text-sm text-gray-600">
                I typically respond within 24-48 hours. For urgent teaching program questions, 
                please mention "UTA Fab Lab" in the subject line.
              </p>
            </div>
            
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Best For</h3>
              <p className="text-sm text-gray-600">
                Pattern making questions, collaboration opportunities, volunteer program 
                inquiries, and technical discussions about sustainable fabrication.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}