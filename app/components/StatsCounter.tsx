"use client"

import { useState, useEffect, useRef } from "react"

interface StatsCounterProps {
  value: number
  suffix: string
}

export default function StatsCounter({ value, suffix }: StatsCounterProps) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const counterRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (counterRef.current) {
      observer.observe(counterRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (isVisible) {
      const duration = 2000 // 2 seconds
      const steps = 60
      const increment = value / steps
      const stepDuration = duration / steps

      let currentStep = 0
      const timer = setInterval(() => {
        currentStep++
        setCount(Math.min(increment * currentStep, value))

        if (currentStep >= steps) {
          clearInterval(timer)
          setCount(value)
        }
      }, stepDuration)

      return () => clearInterval(timer)
    }
  }, [isVisible, value])

  return (
    <div ref={counterRef}>
      {count.toFixed(1)}
      {suffix}
    </div>
  )
}
