import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bradford Arnold — Portfolio',
  description: 'Designer, maker, educator. Heritage craft meets sustainable engineering.',
  openGraph: {
    title: 'Bradford Arnold — Portfolio',
    description: 'Designer, maker, educator. Heritage craft meets sustainable engineering.',
    url: 'https://bradmarnold.github.io/newportfolio',
    siteName: 'Bradford Arnold Portfolio',
    images: [
      {
        url: '/newportfolio/og.png',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="font-sans">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Source+Serif+4:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-neutral-50 text-gray-900 leading-relaxed" style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}>
        <header className="sticky top-0 z-50 bg-neutral-50/90 backdrop-blur-md border-b border-gray-200">
          <nav className="container mx-auto px-4 flex items-center justify-between h-16">
            <a href="/newportfolio/" className="font-bold text-lg text-gray-900 hover:text-brand-yellow-600 transition-colors">
              Bradford Arnold
            </a>
            <ul className="hidden md:flex items-center space-x-6">
              <li><a href="/newportfolio/" className="text-gray-700 hover:text-brand-yellow-600 hover:underline transition-colors">Home</a></li>
              <li><a href="/newportfolio/projects/" className="text-gray-700 hover:text-brand-yellow-600 hover:underline transition-colors">Projects</a></li>
              <li><a href="/newportfolio/teaching/" className="text-gray-700 hover:text-brand-yellow-600 hover:underline transition-colors">Teaching</a></li>
              <li><a href="/newportfolio/about/" className="text-gray-700 hover:text-brand-yellow-600 hover:underline transition-colors">About</a></li>
              <li><a href="/newportfolio/contact/" className="text-gray-700 hover:text-brand-yellow-600 hover:underline transition-colors">Contact</a></li>
            </ul>
            <a 
              href="mailto:bradfordm.arnold@gmail.com" 
              className="bg-brand-yellow text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-brand-yellow-600 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-yellow-600 focus:ring-offset-2"
            >
              Get in Touch
            </a>
          </nav>
        </header>
        
        <main>{children}</main>
        
        <footer className="border-t border-gray-200 py-8 mt-16">
          <div className="container mx-auto px-4 text-center text-gray-600">
            <p>&copy; {new Date().getFullYear()} Bradford Arnold. <a href="mailto:bradfordm.arnold@gmail.com" className="text-brand-yellow-600 hover:underline">bradfordm.arnold@gmail.com</a></p>
          </div>
        </footer>
      </body>
    </html>
  )
}