import React from 'react';
import { motion } from 'framer-motion';
import { Search, Target, Rocket, RefreshCw, Lightbulb } from 'lucide-react';

const steps = [
  {
    id: "iterate",
    title: "Iterate",
    description: "Turn metrics and user feedback into insights that drive continuous improvement.",
    icon: <RefreshCw size={24} />,
  },
  {
    id: "discover",
    title: "Discover",
    description: "Ground every decision in user truth through conversations, data, and jobs-to-be-done mapping.",
    icon: <Search size={24} />,
  },
  {
    id: "ship",
    title: "Ship",
    description: "Deliver value iteratively using vertical slices and feature flags to learn fast.",
    icon: <Rocket size={24} />,
  },
  {
    id: "define",
    title: "Define",
    description: "Translate ambiguity into clarity with crisp problem statements, success metrics, and guardrails.",
    icon: <Target size={24} />,
  },
  {
    id: "prototype",
    title: "Prototype",
    description: "Test the riskiest assumptions early with MVPs before committing engineering resources.",
    icon: <Lightbulb size={24} />,
  }
];

const StepCard = ({ step, style }) => (
  <div style={{
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    maxWidth: '220px',
    ...style
  }}>
    <div style={{
      width: '60px',
      height: '60px',
      borderRadius: '50%',
      border: '1px solid #333',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '0.75rem',
      color: 'var(--text-white)',
      backgroundColor: 'var(--glass-bg)'
    }}>
      {step.icon}
    </div>
    <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-white)' }}>{step.title}</h3>
    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>{step.description}</p>
  </div>
);

const Process = () => {
  return (
    <section id="process" style={{ color: 'var(--text-white)' }}>
      <div style={{ margin: '0 auto', width: '100%' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '1rem', letterSpacing: '-0.03em' }}>
            How I Work
          </h2>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', fontWeight: 400 }}>
            From 'works in a notebook' to 'works at scale'
          </p>
        </div>

        {/* Top row: Iterate — Image — Discover */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '3rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
          <StepCard step={steps[0]} />

          {/* Center Portrait */}
          <div style={{
            width: '280px',
            height: '280px',
            borderRadius: '50%',
            overflow: 'hidden',
            flexShrink: 0,
            border: '2px dashed var(--glass-border)'
          }}>
            <img
              src="/how_i_work.png"
              alt="How I Work"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={(e) => { e.target.src = 'https://via.placeholder.com/280x280?text=PK'; }}
            />
          </div>

          <StepCard step={steps[1]} />
        </div>

        {/* Bottom row: Ship — Prototype — Define */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', gap: '4rem', flexWrap: 'wrap' }}>
          <StepCard step={steps[2]} />
          <StepCard step={steps[4]} style={{ marginTop: '2rem' }} />
          <StepCard step={steps[3]} />
        </div>
      </div>
    </section>
  );
};

export default Process;
