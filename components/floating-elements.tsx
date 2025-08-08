'use client'

export function FloatingElements() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Floating geometric shapes */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-full animate-pulse" 
           style={{ animationDelay: '0s', animationDuration: '4s' }} />
      <div className="absolute top-40 right-20 w-16 h-16 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-lg rotate-45 animate-pulse" 
           style={{ animationDelay: '1s', animationDuration: '3s' }} />
      <div className="absolute bottom-40 left-20 w-12 h-12 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-full animate-pulse" 
           style={{ animationDelay: '2s', animationDuration: '5s' }} />
      <div className="absolute bottom-20 right-40 w-24 h-24 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-lg animate-pulse" 
           style={{ animationDelay: '0.5s', animationDuration: '3.5s' }} />
      
      {/* Floating particles */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400/20 rounded-full animate-bounce" 
           style={{ animationDelay: '0s', animationDuration: '3s' }} />
      <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-indigo-400/20 rounded-full animate-bounce" 
           style={{ animationDelay: '1s', animationDuration: '4s' }} />
      <div className="absolute bottom-1/3 left-1/3 w-3 h-3 bg-purple-400/20 rounded-full animate-bounce" 
           style={{ animationDelay: '2s', animationDuration: '2.5s' }} />
    </div>
  )
}
