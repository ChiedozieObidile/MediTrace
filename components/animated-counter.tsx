'use client'

import { useEffect, useState, useRef } from 'react'

interface AnimatedCounterProps {
  end: number
  duration?: number
  suffix?: string
}

export function AnimatedCounter({ end, duration = 2000, suffix = '' }: AnimatedCounterProps) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [isClient, setIsClient] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (!isClient || !ref.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(ref.current)

    return () => observer.disconnect()
  }, [isVisible, isClient])

  useEffect(() => {
    if (!isVisible || !isClient) return

    let startTime: number
    const startCount = 0
    let animationId: number

    const updateCount = (timestamp: number) => {
      try {
        if (!startTime) startTime = timestamp
        const progress = Math.min((timestamp - startTime) / duration, 1)
        
        const easeOutQuart = 1 - Math.pow(1 - progress, 4)
        const currentCount = Math.floor(easeOutQuart * (end - startCount) + startCount)
        
        setCount(currentCount)

        if (progress < 1) {
          animationId = requestAnimationFrame(updateCount)
        }
      } catch (error) {
        console.warn('Counter animation error:', error)
      }
    }

    animationId = requestAnimationFrame(updateCount)

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId)
      }
    }
  }, [isVisible, end, duration, isClient])

  if (!isClient) {
    return <span className="tabular-nums">{end}{suffix}</span>
  }

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  )
}
