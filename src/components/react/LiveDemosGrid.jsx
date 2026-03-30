import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const LiveDemosGrid = ({ onOpenChat, onOpenMultiAgent }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  return (
    <section id="demos" style={{ padding: 'var(--section-padding)', overflow: 'hidden' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }} ref={ref}>
        <motion.h2 
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
          transition={{ duration: 0.6 }}
          style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--text-white)' }}
        >
          Live AI <span className="gradient-text">Techniques</span>
        </motion.h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '4rem', maxWidth: '600px' }}>
          I don't just talk about Agentic RAG and Knowledge Graphs—I ship them. Test the exact production workflows I manage, live on this site.
        </p>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}
        >
          <SpotlightCard 
            title="Agentic RAG Assistant" 
            tag="Vercel AI SDK + Dify"
            description="Self-correcting, multi-step reasoning LLM pipeline powered by my real work experience docs. Features confidence scores and auto-citations."
            buttonText="Chat with AI"
            featured={true}
            onClick={onOpenChat}
          />
          <SpotlightCard 
            title="GraphRAG Explorer" 
            tag="@sigma/react + NetworkX"
            description="Interactive knowledge graph connecting my projects, skills, and business metrics. Multi-hop queries returned in under 2 seconds."
            buttonText="Explore Graph"
            onClick={() => document.getElementById('graphrag')?.scrollIntoView({ behavior: 'smooth' })}
          />
          <SpotlightCard 
            title="Multi-Agent Orchestrator" 
            tag="Dify + LLM-as-Judge"
            description="Watch a 4-agent virtual product team collaborate, critique, and finalize a rollout plan in real time with a visible task ledger."
            buttonText="View Orchestration"
            onClick={onOpenMultiAgent}
          />
        </motion.div>
      </div>
    </section>
  );
};

// Specialized Card Component with Spotlight Tracking (Refactored to Inline Style)
const SpotlightCard = ({ title, description, tag, buttonText, featured, onClick }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Update CSS variables for the spotlight pseudo-element
    cardRef.current.style.setProperty("--mouse-x", `${x}px`);
    cardRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 12 }
    }
  };

  return (
    <motion.div
      variants={itemVariants}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      style={{
        padding: '2.5rem',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
        minHeight: '280px',
        gridColumn: featured ? '1 / -1' : 'auto',
        background: 'var(--glass-bg)',
        border: '1px solid var(--glass-border)',
        borderRadius: '24px',
        backdropFilter: 'blur(8px)',
        transition: 'all 0.3s ease',
        willChange: 'background, border-color'
      }}
      onMouseEnter={(e) => {
          e.currentTarget.style.background = 'var(--glass-bg-hover)';
          e.currentTarget.style.borderColor = 'var(--accent-cyan)';
      }}
      onMouseLeave={(e) => {
          e.currentTarget.style.background = 'var(--glass-bg)';
          e.currentTarget.style.borderColor = 'var(--glass-border)';
      }}
    >
      {/* Spotlight Effect - Done via a separate overlay div to avoid :before class dependencies */}
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), rgba(0, 240, 255, 0.03), transparent 40%)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <span style={{ 
          fontSize: '0.8rem', 
          textTransform: 'uppercase', 
          letterSpacing: '1px', 
          color: 'var(--accent-purple)',
          fontWeight: 'bold',
          display: 'block',
          marginBottom: '0.5rem'
        }}>
          {tag}
        </span>
        <h3 style={{ fontSize: '1.8rem', color: 'var(--text-white)', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>
          {title}
        </h3>
        <p style={{ color: 'var(--text-silver)', lineHeight: 1.6, marginBottom: '2rem' }}>
          {description}
        </p>
      </div>
      
      <div style={{ position: 'relative', zIndex: 1, marginTop: 'auto' }}>
        <motion.button
          onClick={onClick}
          whileHover={{ x: 5 }}
          style={{
            background: 'transparent',
            color: 'var(--accent-cyan)',
            border: '1px solid var(--accent-cyan)',
            padding: '10px 20px',
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'background 0.3s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(0, 240, 255, 0.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
          }}
        >
          {buttonText} →
        </motion.button>
      </div>
    </motion.div>
  );
};

export default LiveDemosGrid;
