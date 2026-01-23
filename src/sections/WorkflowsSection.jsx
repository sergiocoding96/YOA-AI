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
    <section id="workflows" className="relative py-28 sm:py-36 md:py-44 lg:py-52 overflow-hidden">
      <div className="w-full max-w-6xl mx-auto px-8 sm:px-12 lg:px-16">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-20 sm:mb-24 md:mb-28 lg:mb-32">
          <span className="inline-block px-6 py-2.5 rounded-full text-sm font-medium mb-8 sm:mb-10 bg-accent/10 border border-accent/20 text-accent">
            Process Intelligence
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8 sm:mb-10">
            Your Workflows, <span className="gradient-text">Supercharged</span>
          </h2>
          <p className="text-lg sm:text-xl max-w-3xl mx-auto text-neutral-400 leading-relaxed">
            See how Aegis Intelligence transforms your existing processes
          </p>
        </AnimatedSection>

        {/* Workflow Tabs */}
        <AnimatedSection delay={0.2} className="mb-14 lg:mb-16">
          <div className="flex flex-wrap justify-center gap-4">
            {workflows.map((workflow) => (
              <button
                key={workflow.id}
                onClick={() => setActiveWorkflow(workflow.id)}
                className={`
                  px-6 py-3 rounded-full text-sm sm:text-base font-medium transition-all duration-300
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
            <GlassCard hover={false} padding="spacious">
              {/* Workflow Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-8">
                <div>
                  <div className="flex items-center gap-5 mb-4">
                    <Workflow className="w-8 h-8 text-primary-bright" />
                    <h3 className="text-2xl sm:text-3xl font-bold">{currentWorkflow.title}</h3>
                  </div>
                  <p className="text-base sm:text-lg text-neutral-400">{currentWorkflow.description}</p>
                </div>

                {/* Time Comparison */}
                <div className="flex items-center gap-6 bg-white/5 rounded-2xl p-6">
                  <div className="text-center">
                    <div className="text-xs sm:text-sm text-neutral-500 mb-2">Current</div>
                    <div className="text-lg sm:text-xl font-semibold text-neutral-400">
                      {currentWorkflow.currentTime}
                    </div>
                  </div>
                  <ArrowRight className="w-6 h-6 text-primary-bright" />
                  <div className="text-center">
                    <div className="text-xs sm:text-sm text-primary-bright mb-2">With Aegis</div>
                    <div className="text-lg sm:text-xl font-semibold text-primary-bright">
                      {currentWorkflow.aegisTime}
                    </div>
                  </div>
                  <div className="pl-6 border-l border-white/10">
                    <div className="text-xs sm:text-sm text-neutral-500 mb-2">Improvement</div>
                    <div className="text-lg sm:text-xl font-bold text-accent">
                      {currentWorkflow.improvement}
                    </div>
                  </div>
                </div>
              </div>

              {/* Steps Timeline */}
              <div className="relative">
                {/* Connecting Line */}
                <div className="absolute left-7 top-10 bottom-10 w-px bg-gradient-to-b from-secondary via-primary-bright to-accent hidden md:block" />

                <div className="space-y-6">
                  {currentWorkflow.steps.map((step, index) => {
                    const StepIcon = step.icon;
                    const isAutomated = step.aiAutomated;
                    const isEnhanced = step.aiEnhanced;

                    return (
                      <div
                        key={step.step}
                        className={`
                          relative flex flex-col md:flex-row gap-6 p-6 sm:p-8 rounded-2xl transition-all duration-300
                          ${isAutomated
                            ? 'bg-primary-bright/10 border border-primary-bright/30'
                            : isEnhanced
                              ? 'bg-white/5 border border-white/10'
                              : 'bg-white/[0.02] border border-white/[0.05]'
                          }
                        `}
                      >
                        {/* Step Number & Icon */}
                        <div className="flex items-center gap-5">
                          <div
                            className={`
                              relative z-10 w-14 h-14 rounded-xl flex items-center justify-center shrink-0
                              ${isAutomated
                                ? 'bg-primary-bright/20'
                                : 'bg-white/10'
                              }
                            `}
                          >
                            <StepIcon
                              className={`w-6 h-6 ${isAutomated ? 'text-primary-bright' : 'text-neutral-400'}`}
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
                            <h4 className="font-semibold text-white mb-2">{step.title}</h4>
                          </div>
                          <p className="text-sm sm:text-base text-neutral-400 mb-3">{step.description}</p>

                          {/* AI Badge */}
                          {(isAutomated || isEnhanced) && (
                            <div className="flex items-center gap-3">
                              <div
                                className={`
                                  inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium
                                  ${isAutomated
                                    ? 'bg-primary-bright/20 text-primary-bright'
                                    : 'bg-accent/10 text-accent'
                                  }
                                `}
                              >
                                <Zap className="w-3.5 h-3.5" />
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
              <div className="flex flex-wrap gap-8 mt-12 pt-10 border-t border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-primary-bright" />
                  <span className="text-sm text-neutral-400">AI Automated</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-accent" />
                  <span className="text-sm text-neutral-400">AI Enhanced</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-neutral-500" />
                  <span className="text-sm text-neutral-400">Manual (Human-in-loop)</span>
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
