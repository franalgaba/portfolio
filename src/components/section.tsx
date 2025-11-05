import type { ReactNode } from 'react'

interface SectionProps {
  children: ReactNode
  className?: string
}

/**
 * Reusable section wrapper component for consistent spacing and layout.
 */
export function Section({ children, className = '' }: SectionProps) {
  return <section className={`mb-16 ${className}`}>{children}</section>
}

