import { useState, useEffect, useRef } from 'react'

interface UseAnimatedCounterOptions {
  start?: number
  end: number
  duration?: number
  delay?: number
  easing?: 'linear' | 'easeOut' | 'easeInOut'
  decimals?: number
  startOnMount?: boolean
}

interface UseAnimatedCounterReturn {
  value: number
  formattedValue: string
  isAnimating: boolean
  start: () => void
  reset: () => void
}

const easingFunctions = {
  linear: (t: number) => t,
  easeOut: (t: number) => 1 - Math.pow(1 - t, 3),
  easeInOut: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
}

export function useAnimatedCounter({
  start: startValue = 0,
  end,
  duration = 2000,
  delay = 0,
  easing = 'easeOut',
  decimals = 0,
  startOnMount = true,
}: UseAnimatedCounterOptions): UseAnimatedCounterReturn {
  const [value, setValue] = useState(startValue)
  const [isAnimating, setIsAnimating] = useState(false)
  const animationRef = useRef<number | null>(null)
  const startTimeRef = useRef<number | null>(null)

  const animate = (timestamp: number) => {
    if (!startTimeRef.current) {
      startTimeRef.current = timestamp
    }

    const elapsed = timestamp - startTimeRef.current
    const progress = Math.min(elapsed / duration, 1)
    const easedProgress = easingFunctions[easing](progress)
    const currentValue = startValue + (end - startValue) * easedProgress

    setValue(currentValue)

    if (progress < 1) {
      animationRef.current = requestAnimationFrame(animate)
    } else {
      setValue(end)
      setIsAnimating(false)
    }
  }

  const startAnimation = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current)
    }
    startTimeRef.current = null
    setIsAnimating(true)

    if (delay > 0) {
      setTimeout(() => {
        animationRef.current = requestAnimationFrame(animate)
      }, delay)
    } else {
      animationRef.current = requestAnimationFrame(animate)
    }
  }

  const reset = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current)
    }
    setValue(startValue)
    setIsAnimating(false)
    startTimeRef.current = null
  }

  useEffect(() => {
    if (startOnMount) {
      // Start animation after initial render
      const timeoutId = setTimeout(() => {
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current)
        }
        startTimeRef.current = null
        setIsAnimating(true)

        if (delay > 0) {
          setTimeout(() => {
            animationRef.current = requestAnimationFrame(animate)
          }, delay)
        } else {
          animationRef.current = requestAnimationFrame(animate)
        }
      }, 0)

      return () => {
        clearTimeout(timeoutId)
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current)
        }
      }
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [end, startOnMount, delay])

  const formattedValue = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString()

  return {
    value,
    formattedValue,
    isAnimating,
    start: startAnimation,
    reset,
  }
}

// Hook for scroll-triggered animation
export function useScrollTriggeredCounter(
  options: Omit<UseAnimatedCounterOptions, 'startOnMount'>
): UseAnimatedCounterReturn & { ref: React.RefObject<HTMLDivElement | null> } {
  const ref = useRef<HTMLDivElement>(null)
  const hasTriggered = useRef(false)
  const counter = useAnimatedCounter({ ...options, startOnMount: false })

  useEffect(() => {
    const startFn = counter.start
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasTriggered.current) {
            hasTriggered.current = true
            startFn()
          }
        })
      },
      { threshold: 0.2 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [counter.start])

  return { ...counter, ref }
}

// Hook for live updating counter (like cost counter)
export function useLiveCounter(perSecond: number, startValue: number = 0) {
  const [value, setValue] = useState(startValue)
  const startTimeRef = useRef<number>(0)

  useEffect(() => {
    startTimeRef.current = performance.now()

    const interval = setInterval(() => {
      const elapsed = (performance.now() - startTimeRef.current) / 1000
      setValue(startValue + elapsed * perSecond)
    }, 100)

    return () => clearInterval(interval)
  }, [perSecond, startValue])

  return value
}

export default useAnimatedCounter
