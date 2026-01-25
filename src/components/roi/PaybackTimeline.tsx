import { useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  ReferenceLine,
  Area,
  ComposedChart,
} from 'recharts'
import { GlassCard } from '@/components/shared'
import { formatNaira } from '@/data/statistics'
import { Clock, CheckCircle2 } from 'lucide-react'
import type { ROIResults } from './ROICalculator'
import { IMPLEMENTATION_COST } from './ROICalculator'

interface PaybackTimelineProps {
  results: ROIResults
}

interface TimelineDataPoint {
  month: number
  cumulativeValue: number
  investmentLine: number
  profit: number
  isProfitable: boolean
}

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ value: number; dataKey: string }>
  label?: string
}) => {
  if (!active || !payload || !payload.length) return null

  const cumulativeValue = payload.find((p) => p.dataKey === 'cumulativeValue')?.value ?? 0
  const profit = cumulativeValue - IMPLEMENTATION_COST
  const isProfitable = profit >= 0

  return (
    <div
      className="px-4 py-3 rounded-lg backdrop-blur-xl"
      style={{
        background: 'rgba(10, 10, 10, 0.95)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      <p className="text-sm text-white font-medium mb-2">Month {label}</p>
      <div className="space-y-1">
        <p className="text-xs" style={{ color: 'var(--yoa-cool-gray)' }}>
          Cumulative Savings:{' '}
          <span style={{ color: 'var(--yoa-bright-green)' }}>{formatNaira(cumulativeValue)}</span>
        </p>
        <p className="text-xs" style={{ color: 'var(--yoa-cool-gray)' }}>
          {isProfitable ? 'Net Profit: ' : 'Until Break-even: '}
          <span style={{ color: isProfitable ? 'var(--yoa-bright-green)' : '#ef4444' }}>
            {isProfitable ? formatNaira(profit) : formatNaira(Math.abs(profit))}
          </span>
        </p>
      </div>
    </div>
  )
}

export function PaybackTimeline({ results }: PaybackTimelineProps) {
  const chartData: TimelineDataPoint[] = useMemo(() => {
    const data: TimelineDataPoint[] = []

    for (let month = 0; month <= 12; month++) {
      const cumulativeValue = results.monthlyValue * month
      const profit = cumulativeValue - IMPLEMENTATION_COST

      data.push({
        month,
        cumulativeValue,
        investmentLine: IMPLEMENTATION_COST,
        profit,
        isProfitable: profit >= 0,
      })
    }

    return data
  }, [results])

  const maxValue = useMemo(() => {
    const maxCumulative = results.monthlyValue * 12
    return Math.max(maxCumulative, IMPLEMENTATION_COST) * 1.15
  }, [results])

  const breakEvenReached = results.paybackMonths <= 12
  const breakEvenMonth = Math.ceil(results.paybackMonths)

  return (
    <GlassCard padding="lg" hover={false} className="h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0, 168, 107, 0.15)' }}>
            <Clock className="w-5 h-5" style={{ color: 'var(--yoa-accent)' }} />
          </div>
          <h3 className="text-lg font-semibold text-white">Payback Timeline</h3>
        </div>
      </div>

      {/* Break-even Indicator */}
      <motion.div
        className="mb-4 p-3 rounded-xl flex items-center gap-3"
        style={{
          background: breakEvenReached
            ? 'linear-gradient(135deg, rgba(132, 189, 0, 0.15), rgba(0, 168, 107, 0.1))'
            : 'rgba(255, 255, 255, 0.05)',
          border: breakEvenReached
            ? '1px solid rgba(132, 189, 0, 0.3)'
            : '1px solid rgba(255, 255, 255, 0.1)',
        }}
        key={results.paybackMonths}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <CheckCircle2
          className="w-5 h-5 flex-shrink-0"
          style={{
            color: breakEvenReached ? 'var(--yoa-bright-green)' : 'var(--yoa-cool-gray)',
          }}
        />
        <div>
          <p className="text-sm font-medium text-white">
            {breakEvenReached
              ? `Break-even reached in ${results.paybackMonths.toFixed(1)} months`
              : 'Break-even beyond 12 months'}
          </p>
          {breakEvenReached && (
            <p className="text-xs" style={{ color: 'var(--yoa-cool-gray)' }}>
              {12 - results.paybackMonths > 0
                ? `${(12 - results.paybackMonths).toFixed(1)} months of pure profit in Year 1`
                : 'Adjust inputs to see faster returns'}
            </p>
          )}
        </div>
      </motion.div>

      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 10 }}>
            <defs>
              <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--yoa-bright-green)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="var(--yoa-bright-green)" stopOpacity={0.05} />
              </linearGradient>
            </defs>

            <XAxis
              dataKey="month"
              stroke="var(--yoa-cool-gray)"
              fontSize={11}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => (value === 0 ? 'Start' : `M${value}`)}
            />
            <YAxis
              domain={[0, maxValue]}
              tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`}
              stroke="var(--yoa-cool-gray)"
              fontSize={11}
              axisLine={false}
              tickLine={false}
              width={45}
            />

            <Tooltip content={<CustomTooltip />} />

            {/* Investment reference line */}
            <ReferenceLine
              y={IMPLEMENTATION_COST}
              stroke="var(--yoa-cool-gray)"
              strokeDasharray="5 5"
              strokeOpacity={0.6}
            />

            {/* Break-even marker */}
            {breakEvenReached && (
              <ReferenceLine
                x={breakEvenMonth}
                stroke="var(--yoa-bright-green)"
                strokeDasharray="3 3"
                strokeOpacity={0.8}
              />
            )}

            {/* Profit area (shaded) */}
            <Area
              type="monotone"
              dataKey="cumulativeValue"
              stroke="none"
              fill="url(#profitGradient)"
              animationDuration={1000}
              animationEasing="ease-out"
            />

            {/* Cumulative value line */}
            <Line
              type="monotone"
              dataKey="cumulativeValue"
              stroke="var(--yoa-bright-green)"
              strokeWidth={3}
              dot={false}
              activeDot={{
                r: 6,
                fill: 'var(--yoa-bright-green)',
                stroke: 'white',
                strokeWidth: 2,
              }}
              animationDuration={1000}
              animationEasing="ease-out"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-4 mt-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-0.5" style={{ backgroundColor: 'var(--yoa-bright-green)' }} />
          <span className="text-xs" style={{ color: 'var(--yoa-cool-gray)' }}>
            Cumulative Savings
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-0.5"
            style={{
              background: 'var(--yoa-cool-gray)',
              backgroundImage:
                'repeating-linear-gradient(90deg, var(--yoa-cool-gray) 0, var(--yoa-cool-gray) 4px, transparent 4px, transparent 8px)',
            }}
          />
          <span className="text-xs" style={{ color: 'var(--yoa-cool-gray)' }}>
            Investment ({formatNaira(IMPLEMENTATION_COST)})
          </span>
        </div>
      </div>
    </GlassCard>
  )
}

export default PaybackTimeline
