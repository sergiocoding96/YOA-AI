import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { formatNaira } from '@/data/statistics'

interface AnimatedCounterProps {
  end: number
  start?: number
  duration?: number
  delay?: number
  decimals?: number
  prefix?: string
  suffix?: string
  format?: 'number' | 'naira' | 'percentage'
  className?: string
  style?: React.CSSProperties
  triggerOnScroll?: boolean
  onComplete?: () => void
}

export function AnimatedCounter({
  end,
  start = 0,
  duration = 2000,
  delay = 0,
  decimals = 0,
  prefix = '',
  suffix = '',
  format = 'number',
  className = '',
  style,
  triggerOnScroll = true,
  onComplete,
}: AnimatedCounterProps) {
  const [value, setValue] = useState(start)
  const [hasStarted, setHasStarted] = useState(!triggerOnScroll)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!triggerOnScroll) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true)
        }
      },
      { threshold: 0.2 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [triggerOnScroll, hasStarted])

  useEffect(() => {
    if (!hasStarted) return

    const startTime = Date.now() + delay
    let animationFrame: number

    const animate = () => {
      const now = Date.now()
      if (now < startTime) {
        animationFrame = requestAnimationFrame(animate)
        return
      }

      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // easeOutCubic

      const currentValue = start + (end - start) * eased
      setValue(currentValue)

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      } else {
        setValue(end)
        onComplete?.()
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationFrame)
  }, [hasStarted, start, end, duration, delay, onComplete])

  const formatValue = (val: number): string => {
    switch (format) {
      case 'naira':
        return formatNaira(val)
      case 'percentage':
        return `${decimals > 0 ? val.toFixed(decimals) : Math.round(val)}%`
      default:
        if (decimals > 0) {
          return val.toFixed(decimals)
        }
        return new Intl.NumberFormat('en-NG').format(Math.round(val))
    }
  }

  return (
    <motion.span
      ref={ref}
      className={className}
      style={style}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={hasStarted ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.3 }}
    >
      {prefix}
      {formatValue(value)}
      {suffix}
    </motion.span>
  )
}

// Live counter that updates in real-time (for cost counter)
interface LiveCounterProps {
  perSecond: number
  startValue?: number
  format?: 'number' | 'naira'
  className?: string
}

export function LiveCounter({
  perSecond,
  startValue = 0,
  format = 'naira',
  className = '',
}: LiveCounterProps) {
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

  const formatValue = (val: number): string => {
    if (format === 'naira') {
      return formatNaira(val)
    }
    return new Intl.NumberFormat('en-NG').format(Math.round(val))
  }

  return <span className={className}>{formatValue(value)}</span>
}

export default AnimatedCounter
