'use client'

export const AnimatedBorder = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => {
  return (
    <div className={`neon-border-animated ${className}`}>
      {children}
    </div>
  )
}
