import React, { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Calculator, TrendingUp, Clock, Users, DollarSign, Zap } from 'lucide-react';

/**
 * ROI Calculator Component
 * Interactive calculator showing AI implementation value for insurance operations
 */
const ROICalculator = ({ className = '' }) => {
  // Slider state with insurance-specific defaults
  const [inputs, setInputs] = useState({
    monthlyClaims: 100,
    avgClaimValue: 500000, // ₦500k
    proposalTime: 24, // hours
    monthlyStaffCost: 2000000 // ₦2M
  });

  // Update handler for sliders
  const handleChange = (key, value) => {
    setInputs(prev => ({ ...prev, [key]: Number(value) }));
  };

  // Calculate ROI metrics
  const calculations = useMemo(() => {
    const { monthlyClaims, avgClaimValue, proposalTime, monthlyStaffCost } = inputs;

    // AI improvement factors based on Aegis Intelligence capabilities
    const claimsMultiplier = 2.1; // 110% increase in capacity
    const timeReduction = 0.2; // 80% faster
    const staffEfficiencyGain = 0.35; // 35% productivity boost

    // Current state calculations
    const currentMonthlyValue = monthlyClaims * avgClaimValue;
    const currentYearlyValue = currentMonthlyValue * 12;
    const currentProposalHours = proposalTime;

    // With Aegis calculations
    const newMonthlyClaims = Math.round(monthlyClaims * claimsMultiplier);
    const newMonthlyValue = newMonthlyClaims * avgClaimValue;
    const newYearlyValue = newMonthlyValue * 12;
    const newProposalTime = Math.round(proposalTime * timeReduction);

    // Value calculations
    const monthlyValueIncrease = newMonthlyValue - currentMonthlyValue;
    const yearlyValueIncrease = monthlyValueIncrease * 12;
    const staffSavings = monthlyStaffCost * staffEfficiencyGain * 12;
    const totalAnnualBenefit = yearlyValueIncrease + staffSavings;

    // Investment (placeholder - Professional tier estimate)
    const estimatedInvestment = 15000000; // ₦15M annual
    const paybackMonths = Math.round((estimatedInvestment / (totalAnnualBenefit / 12)));
    const roi = Math.round(((totalAnnualBenefit - estimatedInvestment) / estimatedInvestment) * 100);

    return {
      currentMonthlyClaims: monthlyClaims,
      newMonthlyClaims,
      currentMonthlyValue,
      newMonthlyValue,
      currentYearlyValue,
      newYearlyValue,
      yearlyValueIncrease,
      currentProposalHours,
      newProposalTime,
      staffSavings,
      totalAnnualBenefit,
      paybackMonths: Math.max(1, Math.min(paybackMonths, 24)),
      roi: Math.max(0, roi)
    };
  }, [inputs]);

  // Chart data
  const chartData = [
    {
      name: 'Monthly Claims',
      current: calculations.currentMonthlyClaims,
      withAegis: calculations.newMonthlyClaims,
      unit: ''
    },
    {
      name: 'Proposal Time (hrs)',
      current: calculations.currentProposalHours,
      withAegis: calculations.newProposalTime,
      unit: 'hrs'
    }
  ];

  const valueChartData = [
    {
      name: 'Current',
      value: calculations.currentYearlyValue / 1000000,
    },
    {
      name: 'With Aegis',
      value: calculations.newYearlyValue / 1000000,
    }
  ];

  // Format currency in Naira
  const formatNaira = (value) => {
    if (value >= 1000000000) {
      return `₦${(value / 1000000000).toFixed(1)}B`;
    }
    if (value >= 1000000) {
      return `₦${(value / 1000000).toFixed(1)}M`;
    }
    if (value >= 1000) {
      return `₦${(value / 1000).toFixed(0)}K`;
    }
    return `₦${value}`;
  };

  // Slider configuration
  const sliders = [
    {
      key: 'monthlyClaims',
      label: 'Current Monthly Claims',
      min: 50,
      max: 200,
      step: 10,
      icon: Users,
      format: (v) => v
    },
    {
      key: 'avgClaimValue',
      label: 'Average Claim Value',
      min: 100000,
      max: 5000000,
      step: 100000,
      icon: DollarSign,
      format: formatNaira
    },
    {
      key: 'proposalTime',
      label: 'Current Proposal Time (hours)',
      min: 8,
      max: 48,
      step: 2,
      icon: Clock,
      format: (v) => `${v} hrs`
    },
    {
      key: 'monthlyStaffCost',
      label: 'Monthly Staff Cost',
      min: 500000,
      max: 5000000,
      step: 250000,
      icon: Users,
      format: formatNaira
    }
  ];

  return (
    <div className={`glass-card p-6 sm:p-8 md:p-10 lg:p-12 overflow-hidden ${className}`}>
      {/* Header */}
      <div className="flex items-center gap-4 mb-8 sm:mb-10 lg:mb-12">
        <div className="w-14 h-14 rounded-xl bg-primary-bright/10 flex items-center justify-center flex-shrink-0">
          <Calculator className="w-7 h-7 text-primary-bright" />
        </div>
        <div>
          <h3 className="text-xl sm:text-2xl font-semibold text-white">ROI Calculator</h3>
          <p className="text-sm sm:text-base text-neutral-400 mt-1">Estimate your potential returns with Aegis Intelligence</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 overflow-hidden">
        {/* Input Sliders */}
        <div className="space-y-6 sm:space-y-8 min-w-0 w-full">
          <h4 className="text-sm sm:text-base font-medium text-neutral-400 uppercase tracking-wider mb-6">
            Your Current Operations
          </h4>

          {sliders.map(({ key, label, min, max, step, icon: Icon, format }) => (
            <div key={key} className="space-y-3 w-full">
              <div className="flex items-center justify-between gap-3 w-full">
                <label className="flex items-center gap-3 text-sm sm:text-base text-neutral-300 min-w-0 flex-1">
                  <Icon className="w-5 h-5 text-primary-bright/70 flex-shrink-0" />
                  <span className="truncate">{label}</span>
                </label>
                <span className="text-sm sm:text-base font-medium text-primary-bright flex-shrink-0 whitespace-nowrap">
                  {format(inputs[key])}
                </span>
              </div>
              <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={inputs[key]}
                onChange={(e) => handleChange(key, e.target.value)}
                className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer
                  [&::-webkit-slider-thumb]:appearance-none
                  [&::-webkit-slider-thumb]:w-4
                  [&::-webkit-slider-thumb]:h-4
                  [&::-webkit-slider-thumb]:rounded-full
                  [&::-webkit-slider-thumb]:bg-primary-bright
                  [&::-webkit-slider-thumb]:cursor-pointer
                  [&::-webkit-slider-thumb]:transition-transform
                  [&::-webkit-slider-thumb]:hover:scale-110
                  [&::-moz-range-thumb]:w-4
                  [&::-moz-range-thumb]:h-4
                  [&::-moz-range-thumb]:rounded-full
                  [&::-moz-range-thumb]:bg-primary-bright
                  [&::-moz-range-thumb]:border-0
                  [&::-moz-range-thumb]:cursor-pointer"
              />
              <div className="flex justify-between text-xs text-neutral-500 w-full px-0.5">
                <span>{format(min)}</span>
                <span>{format(max)}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Results */}
        <div className="space-y-8">
          <h4 className="text-sm sm:text-base font-medium text-neutral-400 uppercase tracking-wider mb-6">
            Projected Results with Aegis
          </h4>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 gap-5 lg:gap-6">
            <div className="bg-white/5 rounded-xl p-5 sm:p-6 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-5 h-5 text-primary-bright" />
                <span className="text-xs sm:text-sm text-neutral-400">Monthly Claims</span>
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-white">
                {calculations.newMonthlyClaims}
              </div>
              <div className="text-xs sm:text-sm text-primary-bright mt-1">
                +{calculations.newMonthlyClaims - calculations.currentMonthlyClaims} increase
              </div>
            </div>

            <div className="bg-white/5 rounded-xl p-5 sm:p-6 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-5 h-5 text-primary-bright" />
                <span className="text-xs sm:text-sm text-neutral-400">Proposal Time</span>
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-white">
                {calculations.newProposalTime} hrs
              </div>
              <div className="text-xs sm:text-sm text-primary-bright mt-1">
                {Math.round((1 - calculations.newProposalTime / calculations.currentProposalHours) * 100)}% faster
              </div>
            </div>

            <div className="bg-white/5 rounded-xl p-5 sm:p-6 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <DollarSign className="w-5 h-5 text-accent" />
                <span className="text-xs sm:text-sm text-neutral-400">Annual Value Increase</span>
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-accent">
                {formatNaira(calculations.yearlyValueIncrease)}
              </div>
              <div className="text-xs sm:text-sm text-neutral-400 mt-1">
                Additional revenue capacity
              </div>
            </div>

            <div className="bg-white/5 rounded-xl p-5 sm:p-6 border border-white/10">
              <div className="flex items-center gap-2 mb-3">
                <Calculator className="w-5 h-5 text-accent" />
                <span className="text-xs sm:text-sm text-neutral-400">ROI</span>
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-accent">
                {calculations.roi}%
              </div>
              <div className="text-xs sm:text-sm text-neutral-400 mt-1">
                ~{calculations.paybackMonths} month payback
              </div>
            </div>
          </div>

          {/* Value Comparison Chart */}
          <div className="bg-white/5 rounded-xl p-5 sm:p-6 border border-white/10">
            <h5 className="text-sm sm:text-base font-medium text-neutral-300 mb-5">
              Annual Claims Value (₦ Millions)
            </h5>
            <div className="h-52 sm:h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={valueChartData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis type="number" stroke="#a2aaad" fontSize={12} />
                  <YAxis type="category" dataKey="name" stroke="#a2aaad" fontSize={12} width={80} />
                  <Tooltip
                    formatter={(value) => [`₦${value.toFixed(1)}M`, 'Value']}
                    contentStyle={{
                      backgroundColor: 'rgba(10,10,10,0.9)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {valueChartData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={index === 0 ? '#a2aaad' : '#84BD00'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Payback Timeline */}
          <div className="bg-gradient-to-r from-primary-dark/20 to-primary-bright/20 rounded-xl p-5 sm:p-6 border border-primary-bright/20">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-sm sm:text-base text-neutral-400">Estimated Payback Period</div>
                <div className="text-xl sm:text-2xl font-bold text-white mt-1">
                  {calculations.paybackMonths} {calculations.paybackMonths === 1 ? 'month' : 'months'}
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm sm:text-base text-neutral-400">Total Annual Benefit</div>
                <div className="text-xl sm:text-2xl font-bold text-primary-bright mt-1">
                  {formatNaira(calculations.totalAnnualBenefit)}
                </div>
              </div>
            </div>
            {/* Progress bar */}
            <div className="mt-5 h-2.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary-dark to-primary-bright rounded-full transition-all duration-500"
                style={{ width: `${Math.min((12 / calculations.paybackMonths) * 100, 100)}%` }}
              />
            </div>
            <div className="flex justify-between mt-2 text-xs sm:text-sm text-neutral-500">
              <span>Investment</span>
              <span>Break-even</span>
              <span>Year 1 Profit</span>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <p className="mt-8 text-xs sm:text-sm text-neutral-500 text-center">
        * Projections based on typical implementation results. Actual results may vary based on specific operational factors.
      </p>
    </div>
  );
};

export default ROICalculator;
