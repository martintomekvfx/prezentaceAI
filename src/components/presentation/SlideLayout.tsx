import { ReactNode } from 'react'

interface SlideLayoutProps {
  children: ReactNode
  variant?: 'dark' | 'light'
  className?: string
}

export function SlideLayout({ children, variant = 'light', className = '' }: SlideLayoutProps) {
  const bg = variant === 'dark' ? 'bg-black text-white' : 'bg-white text-black'

  return (
    <div className={`w-screen h-screen overflow-hidden flex flex-col justify-center ${bg} ${className}`}>
      <div className="w-full h-full px-[5vw] py-[5vh] flex flex-col justify-center">
        {children}
      </div>
    </div>
  )
}
