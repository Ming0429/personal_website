import type { ReactNode } from 'react'

interface GlassCardProps {
  className?: string
  children: ReactNode
}

export function GlassCard({ className = '', children }: GlassCardProps) {
  return <div className={`glass rounded-2xl ${className}`}>{children}</div>
}
