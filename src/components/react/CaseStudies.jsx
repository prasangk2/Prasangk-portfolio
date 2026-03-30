import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { ArrowUpRight, ExternalLink, ChevronRight, ChevronLeft } from 'lucide-react';

const CaseStudies = () => {
  const targetRef = useRef(null);
  const isMobile = useMediaQuery('(max-width: 900px)');
  
  // Parallax animation setup
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"]
  });

  // Different translation speeds for parallax effect
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  return (
    <section 
      id="work" 
      ref={targetRef} 
      style={{ 
        position: 'relative', 
        overflow: 'hidden', 
        padding: isMobile ? '4rem 5%' : '100px 0', // Adjusted padding based on mobile
        background: 'transparent', // Inherit from body
        color: 'var(--text-silver)' // Use variable
      }}
    >
      
      {/* Parallax Background Visual */}
      <motion.div style={{
        position: 'absolute',
        top: '-20%',
        left: 0,
        right: 0,
        height: '140%',
        background: 'radial-gradient(circle at right, rgba(var(--accent-purple-rgb, 187, 134, 252), 0.05) 0%, transparent 60%)',
        y: yBg,
        zIndex: 0,
        pointerEvents: 'none'
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 5%', position: 'relative', zIndex: 1 }}>
        
        <div style={{ marginBottom: '6rem' }}>
          <span style={{ color: 'var(--accent-purple)', fontWeight: 'bold', letterSpacing: '2px', fontSize: '0.9rem' }}>PORTFOLIO</span>
          <motion.h2 
            style={{ fontSize: '3.5rem', color: 'var(--text-white)', marginTop: '0.5rem', y: yText, fontWeight: 800 }}
          >
            Deep Dive <span style={{
              backgroundImage: 'linear-gradient(90deg, #bb86fc, #22d3ee)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              WebkitTextFillColor: 'transparent',
            }}>Case Studies</span>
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
            isMobile={isMobile}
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
            isMobile={isMobile}
          />

        </div>
      </div>
    </section>
  );
};

const CaseStudyRow = ({ title, tags, metrics, description, imagePlaceholder, reverse, isMobile }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const pillStyle = {
    padding: '6px 14px',
    borderRadius: '20px',
    fontSize: '0.82rem',
    fontWeight: 500,
    color: 'var(--text-silver)',
    background: 'var(--glass-bg)',
    border: '1px solid var(--glass-border)',
    whiteSpace: 'nowrap',
    textTransform: 'none', // Ensure capitalization from data is preserved
    letterSpacing: '0.02em'
  };

  return (
    <div 
      ref={ref}
      style={{
        display: 'flex',
        flexDirection: isMobile ? 'column' : (reverse ? 'row-reverse' : 'row'),
        gap: isMobile ? '2.5rem' : '5rem',
        alignItems: 'center',
        marginBottom: isMobile ? '4rem' : '8rem'
      }}
    >
      {/* Content Side */}
      <motion.div 
        initial={{ opacity: 0, x: reverse ? 40 : -40 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: reverse ? 40 : -40 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{ 
          flex: '1 1 50%',
          background: 'var(--glass-bg)',
          border: '1px solid var(--glass-border)',
          borderRadius: '24px',
          padding: isMobile ? '1.5rem' : '3rem',
          transition: 'all 0.3s'
        }}
      >
        <div style={{ display: 'flex', gap: '8px', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          {tags.map(tag => (
            <span key={tag} style={pillStyle}>
              {tag}
            </span>
          ))}
        </div>
        
        <h3 style={{ 
          fontSize: isMobile ? '1.8rem' : '2.5rem', 
          fontWeight: 800, 
          color: 'var(--text-white)', 
          marginBottom: '1.5rem', 
          lineHeight: 1.2,
          fontFamily: "'Outfit', sans-serif"
        }}>
          {title}
        </h3>
        
        <p style={{ 
          color: 'var(--text-silver)', 
          fontSize: isMobile ? '1rem' : '1.15rem', 
          lineHeight: 1.7, 
          marginBottom: '2.5rem',
          opacity: 0.9 
        }}>
          {description}
        </p>

        <div style={{ 
          display: 'flex', 
          gap: isMobile ? '1.5rem' : '3.5rem', 
          paddingTop: '2rem', 
          borderTop: '1px solid var(--glass-border)',
          marginTop: 'auto'
        }}>
          {metrics.map((m, i) => (
            <div key={i}>
              <div style={{ fontSize: isMobile ? '1.5rem' : '2.2rem', fontWeight: 900, color: 'var(--accent-cyan)', letterSpacing: '-0.02em' }}>{m.value}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: 600 }}>{m.label}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Visual Side */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        style={{
          flex: '1 1 50%',
          height: isMobile ? '300px' : '450px',
          width: '100%',
          background: 'var(--glass-bg)',
          border: '1px solid var(--glass-border)',
          borderRadius: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          position: 'relative',
          cursor: 'pointer',
          boxShadow: '0 30px 60px rgba(0,0,0,0.4)',
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
        onMouseOver={(e) => { if(!isMobile) { e.currentTarget.style.borderColor = 'var(--accent-cyan)'; e.currentTarget.style.transform = 'scale(1.02)'; } }}
        onMouseOut={(e) => { if(!isMobile) { e.currentTarget.style.borderColor = 'var(--glass-border)'; e.currentTarget.style.transform = 'scale(1)'; } }}
      >
        <div style={{ textAlign: 'center' }}>
          <div style={{ 
            fontSize: '5rem', 
            opacity: 0.05, 
            marginBottom: '1rem',
            filter: 'blur(1px)'
          }}>▶</div>
          <span style={{ 
            color: '#FFFFFF', 
            fontWeight: 800,
            fontSize: '1rem',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            opacity: 0.3
          }}>{imagePlaceholder}</span>
          <div style={{ 
            fontSize: '11px', 
            color: 'var(--accent-cyan)', 
            marginTop: '1rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.15em'
          }}>Interact to View Detail</div>
        </div>
      </motion.div>
    </div>
  );
};

export default CaseStudies;
