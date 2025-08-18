import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  href?: string
}

export default function Card({ children, className = '', href }: CardProps) {
  const cardClasses = `bg-white rounded-2xl shadow-soft border border-gray-200 overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-1 focus-within:ring-2 focus-within:ring-brand-yellow-600 focus-within:ring-offset-2 ${className}`
  
  if (href) {
    return (
      <a href={href} className={cardClasses}>
        {children}
      </a>
    )
  }
  
  return (
    <div className={cardClasses}>
      {children}
    </div>
  )
}

interface CardImageProps {
  src: string
  alt: string
  className?: string
}

export function CardImage({ src, alt, className = '' }: CardImageProps) {
  return (
    <div className={`aspect-[3/2] overflow-hidden ${className}`}>
      <img 
        src={src} 
        alt={alt} 
        className="w-full h-full object-cover"
      />
    </div>
  )
}

interface CardBodyProps {
  children: ReactNode
  className?: string
}

export function CardBody({ children, className = '' }: CardBodyProps) {
  return (
    <div className={`p-6 ${className}`}>
      {children}
    </div>
  )
}