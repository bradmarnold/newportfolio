import SectionHeader from '@/components/ui/section-header'

export default function AboutPage() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <SectionHeader 
          title="About"
          subtitle="Bridging traditional craft with modern innovation."
        />
        
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl shadow-soft border border-gray-200 p-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900" style={{ fontFamily: 'Source Serif 4, serif' }}>
                  What I Do
                </h2>
                <ul className="space-y-4 text-gray-700">
                  <li className="flex items-start">
                    <span className="bg-brand-yellow w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <div>
                      <strong>Modern craft:</strong> Digital pattern drafting (Seamly2D) and CNC fabrication for wood and metal.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-brand-yellow w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <div>
                      <strong>Sustainable engineering:</strong> Low-cost aquaponics sensor suite with live pH, temp, TDS and a web dashboard.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-brand-yellow w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <div>
                      <strong>Traditional heritage:</strong> Adapting early 20th-century pattern-cutting for standardized jeans and trucker-jacket blocks.
                    </div>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white rounded-2xl shadow-soft border border-gray-200 p-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900" style={{ fontFamily: 'Source Serif 4, serif' }}>
                  Background
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  I study at the University of Texas at Arlington. In my free time I volunteer at the UTA Fab Lab, 
                  teach pattern drafting, and pursue hands-on engineering projects. My work focuses on making 
                  traditional crafts more accessible through digital tools while maintaining the quality and 
                  sustainability that heritage techniques offer.
                </p>
              </div>
              
              <div className="bg-white rounded-2xl shadow-soft border border-gray-200 p-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-900" style={{ fontFamily: 'Source Serif 4, serif' }}>
                  Volunteer Program
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  I run a free program at the UTA Fab Lab that teaches students and faculty to draft, laser-cut, 
                  and sew jeans and jackets. This blends heritage patternmaking with modern, sustainable fabrication. 
                  Participants learn the complete workflow from measurements to finished garments.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  The program emphasizes waste reduction through laser nesting, digital pattern storage, and 
                  teaching techniques that participants can use for ongoing projects. Each session includes 
                  both theoretical background and hands-on making time.
                </p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-soft border border-gray-200 p-6">
                <h3 className="text-lg font-semibold mb-4 text-gray-900">Tools & Technologies</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <h4 className="font-medium text-gray-900">Pattern Design</h4>
                    <p className="text-gray-600">Seamly2D, Laser cutting, Traditional drafting</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Fabrication</h4>
                    <p className="text-gray-600">CNC router, CNC lathe, Woodworking, Metalworking</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Electronics</h4>
                    <p className="text-gray-600">Raspberry Pi, Arduino, Sensors, Python</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Web Development</h4>
                    <p className="text-gray-600">Next.js, TypeScript, React</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl shadow-soft border border-gray-200 p-6">
                <h3 className="text-lg font-semibold mb-4 text-gray-900">Current Focus</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Refining 501s pattern grading</li>
                  <li>• Publishing student pattern kits</li>
                  <li>• Expanding aquaponics monitoring</li>
                  <li>• Documentation videos</li>
                  <li>• Teaching material development</li>
                </ul>
              </div>
              
              <div className="bg-brand-yellow-50 rounded-2xl border border-brand-yellow-200 p-6">
                <h3 className="text-lg font-semibold mb-2 text-gray-900">Get Involved</h3>
                <p className="text-sm text-gray-700 mb-4">
                  Interested in the volunteer program or collaborating on sustainable making projects?
                </p>
                <a 
                  href="/newportfolio/contact/" 
                  className="inline-block bg-brand-yellow text-gray-900 px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-yellow-600 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-yellow-600 focus:ring-offset-2"
                >
                  Get in Touch
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}