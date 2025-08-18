import { ReactNode } from 'react'

interface TagProps {
  children: ReactNode
  className?: string
}

export default function Tag({ children, className = '' }: TagProps) {
  return (
    <span className={`inline-block bg-brand-yellow-50 text-gray-800 text-sm px-3 py-1 rounded-full border border-brand-yellow-200 ${className}`}>
      {children}
    </span>
  )
}