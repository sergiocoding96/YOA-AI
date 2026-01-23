import React, { useState } from 'react';
import { Workflow, Zap, Clock, ArrowRight } from 'lucide-react';
import { GlassCard, AnimatedSection } from '../components';
import { workflows } from '../data/workflows';

/**
 * Workflows Section Component
 * Interactive tabbed workflow visualization with AI automation highlights
 */
const WorkflowsSection = () => {
  const [activeWorkflow, setActiveWorkflow] = useState(workflows[0].id);

  const currentWorkflow = workflows.find(w => w.id === activeWorkflow);

  return (
    <section id="workflows" className="relative py-20 sm:py-28 md:py-36 lg:py-40 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16 sm:mb-20 md:mb-24 lg:mb-28">
          <span className="inline-block px-5 py-2 rounded-full text-sm font-medium mb-6 sm:mb-8 bg-accent/10 border border-accent/20 text-accent">
            Process Intelligence
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 px-2">
            Your Workflows, <span className="gradient-text">Supercharged</span>
          </h2>
          <p className="text-lg sm:text-xl max-w-3xl mx-auto text-neutral-400 px-2 leading-relaxed">
            See how Aegis Intelligence transforms your existing processes
          </p>
        </AnimatedSection>

        {/* Workflow Tabs */}
        <AnimatedSection delay={0.2} className="mb-10 lg:mb-12">
          <div className="flex flex-wrap justify-center gap-3">
            {workflows.map((workflow) => (
              <button
                key={workflow.id}
                onClick={() => setActiveWorkflow(workflow.id)}
                className={`
                  px-5 py-2.5 rounded-full text-sm sm:text-base font-medium transition-all duration-300
                  ${activeWorkflow === workflow.id
                    ? 'bg-primary-bright text-black'
                    : 'bg-white/5 text-neutral-400 hover:bg-white/10 hover:text-white border border-white/10'
                  }
                `}
              >
                {workflow.title}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Active Workflow Content */}
        {currentWorkflow && (
          <AnimatedSection delay={0.3} key={currentWorkflow.id}>
            <GlassCard hover={false} className="p-6 sm:p-8 lg:p-10">
              {/* Workflow Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
                <div>
                  <div className="flex items-center gap-4 mb-3">
                    <Workflow className="w-7 h-7 text-primary-bright" />
                    <h3 className="text-2xl sm:text-3xl font-bold">{currentWorkflow.title}</h3>
                  </div>
                  <p className="text-base sm:text-lg text-neutral-400">{currentWorkflow.description}</p>
                </div>

                {/* Time Comparison */}
                <div className="flex items-center gap-5 bg-white/5 rounded-xl p-5">
                  <div className="text-center">
                    <div className="text-xs sm:text-sm text-neutral-500 mb-1">Current</div>
                    <div className="text-lg sm:text-xl font-semibold text-neutral-400">
                      {currentWorkflow.currentTime}
                    </div>
                  </div>
                  <ArrowRight className="w-6 h-6 text-primary-bright" />
                  <div className="text-center">
                    <div className="text-xs sm:text-sm text-primary-bright mb-1">With Aegis</div>
                    <div className="text-lg sm:text-xl font-semibold text-primary-bright">
                      {currentWorkflow.aegisTime}
                    </div>
                  </div>
                  <div className="pl-5 border-l border-white/10">
                    <div className="text-xs sm:text-sm text-neutral-500 mb-1">Improvement</div>
                    <div className="text-lg sm:text-xl font-bold text-accent">
                      {currentWorkflow.improvement}
                    </div>
                  </div>
                </div>
              </div>

              {/* Steps Timeline */}
              <div className="relative">
                {/* Connecting Line */}
                <div className="absolute left-6 top-8 bottom-8 w-px bg-gradient-to-b from-secondary via-primary-bright to-accent hidden md:block" />

                <div className="space-y-5">
                  {currentWorkflow.steps.map((step, index) => {
                    const StepIcon = step.icon;
                    const isAutomated = step.aiAutomated;
                    const isEnhanced = step.aiEnhanced;

                    return (
                      <div
                        key={step.step}
                        className={`
                          relative flex flex-col md:flex-row gap-5 p-5 sm:p-6 rounded-xl transition-all duration-300
                          ${isAutomated
                            ? 'bg-primary-bright/10 border border-primary-bright/30'
                            : isEnhanced
                              ? 'bg-white/5 border border-white/10'
                              : 'bg-white/[0.02] border border-white/[0.05]'
                          }
                        `}
                      >
                        {/* Step Number & Icon */}
                        <div className="flex items-center gap-4">
                          <div
                            className={`
                              relative z-10 w-12 h-12 rounded-xl flex items-center justify-center shrink-0
                              ${isAutomated
                                ? 'bg-primary-bright/20'
                                : 'bg-white/10'
                              }
                            `}
                          >
                            <StepIcon
                              className={`w-5 h-5 ${isAutomated ? 'text-primary-bright' : 'text-neutral-400'}`}
                            />
                          </div>

                          <div className="md:hidden">
                            <span className="text-xs text-neutral-500">Step {step.step}</span>
                            <h4 className="font-semibold text-white">{step.title}</h4>
                          </div>
                        </div>

                        {/* Step Content */}
                        <div className="flex-1">
                          <div className="hidden md:block">
                            <span className="text-xs text-neutral-500">Step {step.step}</span>
                            <h4 className="font-semibold text-white mb-1">{step.title}</h4>
                          </div>
                          <p className="text-sm text-neutral-400 mb-2">{step.description}</p>

                          {/* AI Badge */}
                          {(isAutomated || isEnhanced) && (
                            <div className="flex items-center gap-2">
                              <div
                                className={`
                                  inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium
                                  ${isAutomated
                                    ? 'bg-primary-bright/20 text-primary-bright'
                                    : 'bg-accent/10 text-accent'
                                  }
                                `}
                              >
                                <Zap className="w-3 h-3" />
                                {isAutomated ? 'AI Automated' : 'AI Enhanced'}
                              </div>
                              {step.aiNote && (
                                <span className="text-xs text-neutral-500">{step.aiNote}</span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Legend */}
              <div className="flex flex-wrap gap-6 mt-10 pt-8 border-t border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-3.5 h-3.5 rounded-full bg-primary-bright" />
                  <span className="text-xs sm:text-sm text-neutral-400">AI Automated</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3.5 h-3.5 rounded-full bg-accent" />
                  <span className="text-xs sm:text-sm text-neutral-400">AI Enhanced</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3.5 h-3.5 rounded-full bg-neutral-500" />
                  <span className="text-xs sm:text-sm text-neutral-400">Manual (Human-in-loop)</span>
                </div>
              </div>
            </GlassCard>
          </AnimatedSection>
        )}
      </div>
    </section>
  );
};

export default WorkflowsSection;
