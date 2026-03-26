import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const ArchitectureFlow = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Animated SVG path driving the pipeline
  const pathLength = useTransform(scrollYProgress, [0.2, 0.8], [0, 1]);

  const layers = [
    {
      id: "01",
      title: "Directive",
      subtitle: "User Query Constraint",
      desc: "Capturing natural language intent and converting it to deterministic SOPs via LLM parsing.",
      icon: "🎯"
    },
    {
      id: "02",
      title: "Retrieval",
      subtitle: "GraphRAG + Vector Search",
      desc: "Hybrid search combining semantic similarity and explicit knowledge graph relationships for extreme accuracy.",
      icon: "🕸️"
    },
    {
      id: "03",
      title: "Orchestration",
      subtitle: "Multi-Agent Reflection",
      desc: "Specialized agents (Planner, Critic, Executer) collaborating and refining the output via internal loops.",
      icon: "🧠"
    },
    {
      id: "04",
      title: "Execution",
      subtitle: "Deterministic Output",
      desc: "Final structured JSON or business action executed with 100% confidence and explicit citations.",
      icon: "⚡"
    }
  ];

  return (
    <section id="architecture" ref={containerRef} style={{ padding: 'var(--section-padding)', position: 'relative' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ fontSize: '3rem', color: 'var(--text-white)' }}
          >
            The <span className="gradient-text">4-Layer</span> Pipeline
          </motion.h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginTop: '1rem' }}>
            My proprietary architecture for eliminating AI hallucination in production.
          </p>
        </div>

        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          
          {/* Animated SVG Connector Background */}
          <svg style={{ position: 'absolute', top: '50px', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '4px', height: '100%', zIndex: 0 }}>
            <motion.line 
              x1="2" y1="0" x2="2" y2="100%" 
              stroke="var(--accent-cyan)" 
              strokeWidth="4" 
              strokeDasharray="10 10"
              style={{ pathLength }}
            />
          </svg>

          {layers.map((layer, index) => (
            <LayerCard key={layer.id} layer={layer} index={index} />
          ))}
          
        </div>
      </div>
    </section>
  );
};

const LayerCard = ({ layer, index }) => {
  const isLeft = index % 2 === 0;
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { margin: "-100px", once: true });

  const slideDir = isLeft ? -50 : 50;

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: isLeft ? 'flex-start' : 'flex-end',
      position: 'relative',
      width: '100%'
    }}>
      {/* Node Marker aligned with the center SVG line */}
      <motion.div 
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : { scale: 0 }}
        transition={{ type: "spring", delay: 0.2 }}
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          width: '50px',
          height: '50px',
          background: 'var(--bg-obsidian-light)',
          border: '2px solid var(--accent-cyan)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.5rem',
          zIndex: 2,
          boxShadow: '0 0 15px rgba(0, 240, 255, 0.5)'
        }}
      >
        {layer.icon}
      </motion.div>

      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, x: slideDir }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: slideDir }}
        transition={{ type: "spring", stiffness: 100, damping: 12 }}
        whileHover={{ scale: 1.02 }}
        className="glass-panel"
        style={{ 
          width: '45%', 
          padding: '2rem', 
          position: 'relative',
          zIndex: 1,
          cursor: 'pointer' // preparing for click-to-open-demo 
        }}
      >
        <span style={{ color: 'var(--accent-purple)', fontWeight: 'bold', fontSize: '0.9rem', letterSpacing: '2px' }}>
          LAYER {layer.id}
        </span>
        <h3 style={{ fontSize: '1.8rem', color: 'var(--text-white)', margin: '0.5rem 0' }}>{layer.title}</h3>
        <span style={{ color: 'var(--accent-cyan)', display: 'block', marginBottom: '1rem', fontWeight: 600 }}>
          {layer.subtitle}
        </span>
        <p style={{ color: 'var(--text-silver)', lineHeight: 1.5 }}>{layer.desc}</p>
      </motion.div>
    </div>
  );
};

export default ArchitectureFlow;
