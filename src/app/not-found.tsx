export default function NotFound() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-soft border border-gray-200 p-12">
            <div className="text-6xl font-bold text-brand-yellow mb-4">404</div>
            <h1 className="text-3xl font-bold mb-4 text-gray-900" style={{ fontFamily: 'Source Serif 4, serif' }}>
              Page Not Found
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              The page you're looking for doesn't exist or has been moved.
            </p>
            <div className="space-x-4">
              <a 
                href="/newportfolio/" 
                className="inline-block bg-brand-yellow text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-brand-yellow-600 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-yellow-600 focus:ring-offset-2"
              >
                Go Home
              </a>
              <a 
                href="/newportfolio/projects/" 
                className="inline-block bg-gray-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2"
              >
                View Projects
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}