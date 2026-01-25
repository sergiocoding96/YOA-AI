import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from 'recharts'
import { GlassCard } from '@/components/shared'
import { formatNaira } from '@/data/statistics'
import { TrendingUp } from 'lucide-react'
import type { ROIResults } from './ROICalculator'
import { IMPLEMENTATION_COST } from './ROICalculator'

interface ValueComparisonChartProps {
  results: ROIResults
}

interface ChartDataItem {
  name: string
  value: number
  fill: string
  isNegative?: boolean
}

const CustomTooltip = ({
  active,
  payload,
}: {
  active?: boolean
  payload?: Array<{ payload: ChartDataItem }>
}) => {
  if (!active || !payload || !payload.length) return null

  const data = payload[0].payload
  const displayValue = data.isNegative
    ? `-${formatNaira(Math.abs(data.value))}`
    : formatNaira(data.value)

  return (
    <div
      className="px-3 py-2 rounded-lg backdrop-blur-xl"
      style={{
        background: 'rgba(10, 10, 10, 0.9)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      <p className="text-sm text-white font-medium">{data.name}</p>
      <p
        className="text-lg font-bold"
        style={{ color: data.isNegative ? '#ef4444' : 'var(--yoa-bright-green)' }}
      >
        {displayValue}
      </p>
    </div>
  )
}

export function ValueComparisonChart({ results }: ValueComparisonChartProps) {
  const chartData: ChartDataItem[] = useMemo(() => {
    return [
      {
        name: 'Investment',
        value: IMPLEMENTATION_COST,
        fill: 'var(--yoa-cool-gray)',
      },
      {
        name: 'Year 1 Savings',
        value: results.annualValue,
        fill: 'var(--yoa-accent)',
      },
      {
        name: 'Net Profit',
        value: Math.abs(results.year1Profit),
        fill: results.year1Profit >= 0 ? 'var(--yoa-bright-green)' : '#ef4444',
        isNegative: results.year1Profit < 0,
      },
    ]
  }, [results])

  const maxValue = useMemo(() => {
    return Math.max(...chartData.map((d) => d.value)) * 1.1
  }, [chartData])

  const profitMultiple = useMemo(() => {
    if (results.year1Profit <= 0) return null
    return (results.annualValue / IMPLEMENTATION_COST).toFixed(1)
  }, [results])

  return (
    <GlassCard padding="lg" hover={false} className="h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(132, 189, 0, 0.15)' }}>
            <TrendingUp className="w-5 h-5" style={{ color: 'var(--yoa-bright-green)' }} />
          </div>
          <h3 className="text-lg font-semibold text-white">Year 1 Value Comparison</h3>
        </div>
        {profitMultiple && (
          <motion.span
            className="px-3 py-1 rounded-full text-sm font-bold"
            style={{
              backgroundColor: 'rgba(132, 189, 0, 0.15)',
              color: 'var(--yoa-bright-green)',
            }}
            key={profitMultiple}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {profitMultiple}x Return
          </motion.span>
        )}
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
          >
            <XAxis
              type="number"
              domain={[0, maxValue]}
              tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`}
              stroke="var(--yoa-cool-gray)"
              fontSize={12}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              type="category"
              dataKey="name"
              stroke="var(--yoa-cool-gray)"
              fontSize={12}
              axisLine={false}
              tickLine={false}
              width={90}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }} />
            <Bar
              dataKey="value"
              radius={[0, 8, 8, 0]}
              animationDuration={800}
              animationEasing="ease-out"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-4 mt-4">
        {chartData.map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded" style={{ backgroundColor: item.fill }} />
            <span className="text-xs" style={{ color: 'var(--yoa-cool-gray)' }}>
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </GlassCard>
  )
}

export default ValueComparisonChart
