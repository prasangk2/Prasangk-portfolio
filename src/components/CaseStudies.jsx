import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const CaseStudies = () => {
  const targetRef = useRef(null);
  
  // Parallax animation setup
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"]
  });

  // Different translation speeds for parallax effect
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  return (
    <section id="work" ref={targetRef} style={{ position: 'relative', overflow: 'hidden', padding: '100px 0' }}>
      
      {/* Parallax Background Visual */}
      <motion.div style={{
        position: 'absolute',
        top: '-20%',
        left: 0,
        right: 0,
        height: '140%',
        background: 'radial-gradient(circle at right, rgba(187, 134, 252, 0.05) 0%, transparent 60%)',
        y: yBg,
        zIndex: 0,
        pointerEvents: 'none'
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 5%', position: 'relative', zIndex: 1 }}>
        
        <div style={{ marginBottom: '6rem' }}>
          <span style={{ color: 'var(--accent-purple)', fontWeight: 'bold', letterSpacing: '2px', fontSize: '0.9rem' }}>PORTFOLIO</span>
          <motion.h2 
            style={{ fontSize: '3.5rem', color: 'var(--text-white)', marginTop: '0.5rem', y: yText }}
          >
            Deep Dive <span className="gradient-text">Case Studies</span>
          </motion.h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8rem' }}>
          
          {/* Case Study 1: GemGem */}
          <CaseStudyRow 
            title="GemGem B2B Optimization"
            tags={["Agentic Flows", "Marketplace Strategy", "0-to-1 Build"]}
            metrics={[
              { label: "Onboarding Time", value: "45m → 9m" },
              { label: "Purchase Conviction", value: "+31%" }
            ]}
            description="Re-architected the buyer trust funnel using AI-driven authentication and streamlined KYC documentation. Deployed targeted LLM prompts to summarize seller reliability and reduced platform friction."
            imagePlaceholder="GemGem Platform Architecture"
          />

          {/* Case Study 2: AI Internal Tooling */}
          <CaseStudyRow 
            title="Antigravity Operations Automation"
            tags={["Internal SaaS", "GenAI Tooling", "Process Efficiency"]}
            metrics={[
              { label: "Manual Effort", value: "-60%" },
              { label: "Deployment", value: "11 Days" }
            ]}
            description="Built an internal platform enabling non-technical operators to construct customized LLM chains for content vetting and contract parsing without relying on engineering bandwidth."
            imagePlaceholder="Process Flow Automation Diagram"
            reverse
          />

        </div>
      </div>
    </section>
  );
};

const CaseStudyRow = ({ title, tags, metrics, description, imagePlaceholder, reverse }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div 
      ref={ref}
      style={{
        display: 'flex',
        flexDirection: reverse ? 'row-reverse' : 'row',
        gap: '4rem',
        alignItems: 'center',
        flexWrap: 'wrap'
      }}
    >
      <motion.div 
        initial={{ opacity: 0, x: reverse ? 50 : -50 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: reverse ? 50 : -50 }}
        transition={{ duration: 0.6, type: "spring" }}
        style={{ flex: '1 1 400px' }}
      >
        <div style={{ display: 'flex', gap: '10px', marginBottom: '1rem', flexWrap: 'wrap' }}>
          {tags.map(tag => (
            <span key={tag} style={{ 
              fontSize: '0.8rem', padding: '4px 12px', 
              background: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)',
              borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)'
            }}>
              {tag}
            </span>
          ))}
        </div>
        
        <h3 style={{ fontSize: '2.5rem', color: 'var(--text-white)', marginBottom: '1.5rem', lineHeight: 1.1 }}>
          {title}
        </h3>
        
        <p style={{ color: 'var(--text-silver)', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '2rem' }}>
          {description}
        </p>

        <div style={{ display: 'flex', gap: '2rem' }}>
          {metrics.map((m, i) => (
            <div key={i}>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent-cyan)' }}>{m.value}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{m.label}</div>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="glass-panel"
        style={{
          flex: '1 1 400px',
          height: '350px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          position: 'relative',
          cursor: 'pointer'
        }}
        whileHover={{ scale: 1.02 }}
      >
        {/* Placeholder for Video/Image hover-to-play */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', opacity: 0.2, marginBottom: '1rem' }}>▶</div>
          <span style={{ color: 'var(--text-muted)' }}>{imagePlaceholder}</span>
          <div style={{ fontSize: '0.8rem', color: 'var(--accent-purple)', marginTop: '10px' }}>Hover to Play Asset</div>
        </div>
      </motion.div>
    </div>
  );
};

export default CaseStudies;
