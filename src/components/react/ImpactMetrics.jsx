import React, { useEffect, useState } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';

const ImpactMetrics = () => {
  return (
    <section id="impact" style={{ padding: 'var(--section-padding)', overflow: 'hidden' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--text-white)' }}
        >
          Proven Business <span className="gradient-text">Impact</span>
        </motion.h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '4rem', maxWidth: '600px' }}>
          Translating complex AI architectures into measurable growth, efficiency, and scale metrics across consumer tech and enterprise SaaS.
        </p>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem',
          marginBottom: '5rem'
        }}>
          <MetricCard 
            endValue={43} 
            suffix="K" 
            prefix="$" 
            label="Monthly Revenue Recovered" 
            description="Via automated user interaction and friction reduction." 
            delay={0.1} 
          />
          <MetricCard 
            endValue={80} 
            suffix="%" 
            label="Onboarding Reduction" 
            description="From 45 mins down to 9 mins with GenAI trust signals." 
            delay={0.2} 
          />
          <MetricCard 
            endValue={31} 
            suffix="%" 
            label="Confidence Lift" 
            description="Increase in high-ticket purchase conviction through ML insights." 
            delay={0.3} 
          />
          <MetricCard 
            endValue={4} 
            suffix="+" 
            label="Years Experience" 
            description="Shipping deep-tech products matching market demands." 
            delay={0.4} 
          />
        </div>

        {/* Infinite Logo Marquee */}
        <div>
          <h3 style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '1.5rem', textAlign: 'center' }}>Trusted by innovative teams</h3>
          <div className="marquee-container" style={{
            overflow: 'hidden',
            display: 'flex',
            width: '100%',
            maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)'
          }}>
            <motion.div 
              style={{ display: 'flex', gap: '4rem', minWidth: '200%' }}
              animate={{ x: [0, -1000] }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              whileHover={{ animationPlayState: "paused" }}
            >
              <Logo name="GemGem" />
              <Logo name="Boat" />
              <Logo name="Mamaearth" />
              <Logo name="Safari" />
              <Logo name="Antigravity" />
              {/* Duplicates for infinite loop */}
              <Logo name="GemGem" />
              <Logo name="Boat" />
              <Logo name="Mamaearth" />
              <Logo name="Safari" />
              <Logo name="Antigravity" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const MetricCard = ({ endValue, suffix = "", prefix = "", label, description, delay }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let startTime;
      const duration = 2000; // 2 seconds

      const animateCount = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        
        // Easing function: easeOutQuart
        const easeProgress = 1 - Math.pow(1 - progress, 4);
        
        setCount(Math.floor(easeProgress * endValue));

        if (progress < 1) {
          requestAnimationFrame(animateCount);
        }
      };

      requestAnimationFrame(animateCount);
    }
  }, [isInView, endValue]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay }}
      style={{ 
          padding: '2rem', 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '1rem',
          background: 'var(--glass-bg)',
          border: '1px solid var(--glass-border)',
          borderRadius: '24px',
          backdropFilter: 'blur(12px)',
          transition: 'all 0.3s ease'
      }}
      onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-10px)';
          e.currentTarget.style.boxShadow = '0 15px 40px 0 rgba(0, 240, 255, 0.15)';
          e.currentTarget.style.borderColor = 'var(--accent-cyan)';
      }}
      onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'none';
          e.currentTarget.style.borderColor = 'var(--glass-border)';
      }}
    >
      <div style={{ fontSize: '3.5rem', fontWeight: '800', fontFamily: 'var(--font-heading)', color: 'var(--accent-cyan)' }}>
        {prefix}{count}{suffix}
      </div>
      <h3 style={{ fontSize: '1.25rem', color: 'var(--text-white)' }}>{label}</h3>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.5 }}>
        {description}
      </p>
    </motion.div>
  );
};

const Logo = ({ name }) => (
  <div style={{ 
    fontSize: '2rem', 
    fontWeight: 'bold', 
    color: 'var(--text-muted)', 
    opacity: 0.5,
    transition: 'all 0.3s ease',
    cursor: 'pointer'
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.color = 'var(--text-white)';
    e.currentTarget.style.opacity = '1';
    e.currentTarget.style.transform = 'scale(1.1)';
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.color = 'var(--text-muted)';
    e.currentTarget.style.opacity = '0.5';
    e.currentTarget.style.transform = 'scale(1)';
  }}
  >
    {name}
  </div>
);

export default ImpactMetrics;
