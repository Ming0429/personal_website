import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  className?: string
  children: ReactNode
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(function GlassCard(
  { className = '', children, ...props },
  ref,
) {
  return (
    <div ref={ref} className={`glass rounded-2xl ${className}`} {...props}>
      {children}
    </div>
  )
})
