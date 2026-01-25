import { useState, useCallback, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Calculator, RotateCcw, Users, Clock, Banknote, FileText } from 'lucide-react'
import { GlassCard, AnimatedCounter } from '@/components/shared'
import { formatNaira } from '@/data/statistics'

interface SliderConfig {
  min: number
  max: number
  default: number
  step?: number
}

interface ROIInputs {
  claimsPerMonth: number
  queriesPerClaim: number
  currentQueryTime: number
  hourlyRate: number
}

interface ROIResults {
  annualQueries: number
  timeSavedPerQuery: number
  totalHoursSaved: number
  annualValue: number
  year1Profit: number
  monthlyValue: number
  paybackMonths: number
  fiveYearProfit: number
}

const IMPLEMENTATION_COST = 7500000

const sliderConfigs: Record<keyof ROIInputs, SliderConfig> = {
  claimsPerMonth: { min: 50, max: 500, default: 100, step: 10 },
  queriesPerClaim: { min: 1, max: 10, default: 3, step: 1 },
  currentQueryTime: { min: 10, max: 45, default: 20, step: 1 },
  hourlyRate: { min: 3000, max: 10000, default: 5000, step: 100 },
}

const defaultInputs: ROIInputs = {
  claimsPerMonth: sliderConfigs.claimsPerMonth.default,
  queriesPerClaim: sliderConfigs.queriesPerClaim.default,
  currentQueryTime: sliderConfigs.currentQueryTime.default,
  hourlyRate: sliderConfigs.hourlyRate.default,
}

function calculateROI(inputs: ROIInputs): ROIResults {
  const { claimsPerMonth, queriesPerClaim, currentQueryTime, hourlyRate } = inputs

  // Annual queries = claims per month x 12 x queries per claim
  const annualQueries = claimsPerMonth * 12 * queriesPerClaim

  // Time saved per query = current query time x 0.85 (85% time savings)
  const timeSavedPerQuery = currentQueryTime * 0.85

  // Total hours saved = (annual queries x time saved per query) / 60
  const totalHoursSaved = (annualQueries * timeSavedPerQuery) / 60

  // Annual value = total hours saved x hourly rate
  const annualValue = totalHoursSaved * hourlyRate

  // Year 1 profit = annual value - implementation cost
  const year1Profit = annualValue - IMPLEMENTATION_COST

  // Monthly value = annual value / 12
  const monthlyValue = annualValue / 12

  // Payback months = implementation cost / monthly value
  const paybackMonths = monthlyValue > 0 ? IMPLEMENTATION_COST / monthlyValue : Infinity

  // Five year profit = (annual value x 5) - implementation cost
  const fiveYearProfit = annualValue * 5 - IMPLEMENTATION_COST

  return {
    annualQueries,
    timeSavedPerQuery,
    totalHoursSaved,
    annualValue,
    year1Profit,
    monthlyValue,
    paybackMonths,
    fiveYearProfit,
  }
}

interface CustomSliderProps {
  label: string
  value: number
  onChange: (value: number) => void
  config: SliderConfig
  icon: React.ReactNode
  formatValue?: (value: number) => string
  unit?: string
}

function CustomSlider({
  label,
  value,
  onChange,
  config,
  icon,
  formatValue,
  unit,
}: CustomSliderProps) {
  const percentage = ((value - config.min) / (config.max - config.min)) * 100

  const displayValue = formatValue ? formatValue(value) : `${value}${unit || ''}`

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-[var(--yoa-bright-green)]">{icon}</span>
          <label className="text-white text-sm font-medium">{label}</label>
        </div>
        <span className="text-lg font-bold" style={{ color: 'var(--yoa-bright-green)' }}>
          {displayValue}
        </span>
      </div>
      <div className="relative h-3 rounded-full bg-white/10">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            background: 'linear-gradient(90deg, var(--yoa-dark-green), var(--yoa-bright-green))',
          }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.1, ease: 'linear' }}
        />
        <input
          type="range"
          min={config.min}
          max={config.max}
          step={config.step || 1}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          aria-label={label}
        />
        <motion.div
          className="absolute top-1/2 w-5 h-5 rounded-full border-2 shadow-lg pointer-events-none"
          style={{
            left: `${percentage}%`,
            transform: 'translate(-50%, -50%)',
            background: 'var(--yoa-bright-green)',
            borderColor: 'white',
            boxShadow: '0 0 15px rgba(132, 189, 0, 0.5)',
          }}
          animate={{ left: `${percentage}%` }}
          transition={{ duration: 0.1, ease: 'linear' }}
        />
      </div>
      <div className="flex justify-between mt-1 text-xs" style={{ color: 'var(--yoa-cool-gray)' }}>
        <span>
          {config.min}
          {unit || ''}
        </span>
        <span>
          {config.max}
          {unit || ''}
        </span>
      </div>
    </div>
  )
}

interface ResultCardProps {
  label: string
  value: number
  format: 'naira' | 'months'
  highlight?: boolean
  negative?: boolean
}

function ResultCard({
  label,
  value,
  format,
  highlight = false,
  negative = false,
}: ResultCardProps) {
  const displayValue = useMemo(() => {
    if (format === 'naira') {
      return formatNaira(Math.abs(value))
    }
    if (format === 'months') {
      if (!isFinite(value)) return 'N/A'
      return `${value.toFixed(1)} months`
    }
    return value.toString()
  }, [value, format])

  const isNegative = value < 0 || negative

  return (
    <motion.div
      className={`p-4 rounded-xl border transition-all duration-300 ${
        highlight
          ? 'bg-gradient-to-br from-[var(--yoa-bright-green)]/20 to-[var(--yoa-dark-green)]/10 border-[var(--yoa-bright-green)]/30'
          : 'bg-white/5 border-white/10'
      }`}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <p
        className="text-xs uppercase tracking-wider mb-1"
        style={{ color: 'var(--yoa-cool-gray)' }}
      >
        {label}
      </p>
      <motion.p
        className={`text-xl md:text-2xl font-bold ${isNegative ? 'text-red-400' : ''}`}
        style={!isNegative ? { color: 'var(--yoa-bright-green)' } : undefined}
        key={value}
        initial={{ opacity: 0.5, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {isNegative && format === 'naira' && '-'}
        {displayValue}
      </motion.p>
    </motion.div>
  )
}

interface ROICalculatorProps {
  onResultsChange?: (results: ROIResults) => void
}

export function ROICalculator({ onResultsChange }: ROICalculatorProps) {
  const [inputs, setInputs] = useState<ROIInputs>(defaultInputs)

  const results = useMemo(() => {
    const calculated = calculateROI(inputs)
    onResultsChange?.(calculated)
    return calculated
  }, [inputs, onResultsChange])

  const handleInputChange = useCallback((key: keyof ROIInputs, value: number) => {
    setInputs((prev) => ({ ...prev, [key]: value }))
  }, [])

  const handleReset = useCallback(() => {
    setInputs(defaultInputs)
  }, [])

  const isDefault = useMemo(() => {
    return Object.keys(defaultInputs).every(
      (key) => inputs[key as keyof ROIInputs] === defaultInputs[key as keyof ROIInputs]
    )
  }, [inputs])

  return (
    <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
      {/* Calculator Inputs */}
      <GlassCard padding="lg" hover={false} className="relative overflow-hidden">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(132, 189, 0, 0.15)' }}>
              <Calculator className="w-5 h-5" style={{ color: 'var(--yoa-bright-green)' }} />
            </div>
            <h3 className="text-lg font-semibold text-white">Your Business Inputs</h3>
          </div>
          <button
            onClick={handleReset}
            disabled={isDefault}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 ${
              isDefault ? 'opacity-40 cursor-not-allowed' : 'hover:bg-white/10 active:scale-95'
            }`}
            style={{ color: 'var(--yoa-cool-gray)' }}
            aria-label="Reset to default values"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>

        <CustomSlider
          label="Claims processed per month"
          value={inputs.claimsPerMonth}
          onChange={(v) => handleInputChange('claimsPerMonth', v)}
          config={sliderConfigs.claimsPerMonth}
          icon={<FileText className="w-4 h-4" />}
        />

        <CustomSlider
          label="Coverage queries per claim"
          value={inputs.queriesPerClaim}
          onChange={(v) => handleInputChange('queriesPerClaim', v)}
          config={sliderConfigs.queriesPerClaim}
          icon={<Users className="w-4 h-4" />}
        />

        <CustomSlider
          label="Current query time (minutes)"
          value={inputs.currentQueryTime}
          onChange={(v) => handleInputChange('currentQueryTime', v)}
          config={sliderConfigs.currentQueryTime}
          icon={<Clock className="w-4 h-4" />}
          unit=" min"
        />

        <CustomSlider
          label="Senior staff hourly rate"
          value={inputs.hourlyRate}
          onChange={(v) => handleInputChange('hourlyRate', v)}
          config={sliderConfigs.hourlyRate}
          icon={<Banknote className="w-4 h-4" />}
          formatValue={(v) => formatNaira(v)}
        />

        {/* Calculation Summary */}
        <div
          className="mt-4 pt-4 border-t text-sm"
          style={{ borderColor: 'rgba(255, 255, 255, 0.1)', color: 'var(--yoa-cool-gray)' }}
        >
          <p>
            Based on{' '}
            <span style={{ color: 'var(--yoa-bright-green)' }}>
              {results.annualQueries.toLocaleString()}
            </span>{' '}
            annual queries with <span style={{ color: 'var(--yoa-bright-green)' }}>85%</span> time
            savings
          </p>
        </div>
      </GlassCard>

      {/* Results Display */}
      <GlassCard padding="lg" hover={false} className="relative overflow-hidden">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(0, 168, 107, 0.15)' }}>
            <Calculator className="w-5 h-5" style={{ color: 'var(--yoa-accent)' }} />
          </div>
          <h3 className="text-lg font-semibold text-white">Your Projected ROI</h3>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <ResultCard label="Annual Value" value={results.annualValue} format="naira" highlight />
          <ResultCard
            label="Year 1 Net Profit"
            value={results.year1Profit}
            format="naira"
            negative={results.year1Profit < 0}
          />
          <ResultCard label="Payback Period" value={results.paybackMonths} format="months" />
          <ResultCard
            label="5-Year Profit"
            value={results.fiveYearProfit}
            format="naira"
            highlight
          />
        </div>

        {/* Hours Saved Highlight */}
        <motion.div
          className="mt-6 p-4 rounded-xl text-center"
          style={{
            background: 'linear-gradient(135deg, rgba(0, 123, 95, 0.2), rgba(132, 189, 0, 0.1))',
            border: '1px solid rgba(132, 189, 0, 0.2)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-sm mb-1" style={{ color: 'var(--yoa-cool-gray)' }}>
            Senior Staff Time Recovered Annually
          </p>
          <p className="text-3xl font-bold glow-text" style={{ color: 'var(--yoa-bright-green)' }}>
            <AnimatedCounter
              end={Math.round(results.totalHoursSaved)}
              duration={1000}
              triggerOnScroll={false}
              suffix=" hours"
            />
          </p>
        </motion.div>

        {/* Implementation Cost Reference */}
        <p className="mt-4 text-center text-xs" style={{ color: 'var(--yoa-cool-gray)' }}>
          Based on implementation cost of {formatNaira(IMPLEMENTATION_COST)}
        </p>
      </GlassCard>
    </div>
  )
}

export default ROICalculator
export { calculateROI, IMPLEMENTATION_COST }
export type { ROIInputs, ROIResults }
