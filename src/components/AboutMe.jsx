import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const AboutMe = () => {
  const containerRef = React.useRef(null);
  
  // Subtle entrance animation based on local scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const textOpacity = useTransform(scrollYProgress, [0.1, 0.3], [0, 1]);
  const textTranslate = useTransform(scrollYProgress, [0.1, 0.3], [40, 0]);

  return (
    <section 
      id="about" 
      ref={containerRef}
      style={{
        position: 'relative',
        minHeight: '100vh',
        padding: '120px 5%',
        overflow: 'hidden',
        // Note: background-color is managed globally by App.jsx
      }}
    >
      {/* Decorative Giant "ABOUT ME" Background text */}
      <motion.div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '100%',
          textAlign: 'center',
          zIndex: 0,
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        <h2 style={{
          fontSize: 'clamp(8rem, 25vw, 24rem)',
          fontWeight: 900,
          color: 'rgba(255, 255, 255, 0.02)', // Very muted dark mode look
          fontFamily: "'Outfit', sans-serif",
          textTransform: 'uppercase',
          letterSpacing: '-0.05em',
          lineHeight: 0.8,
          margin: 0,
          whiteSpace: 'nowrap'
        }}>
          ABOUT ME
        </h2>
      </motion.div>

      {/* Main Content Grid */}
      <div style={{
        maxWidth: '1300px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.8fr)',
        gap: '6rem',
        alignItems: 'center',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Left: Bio Content */}
        <motion.div
          style={{
            opacity: textOpacity,
            y: textTranslate,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <div style={{ width: '40px', height: '2px', background: 'rgba(255, 255, 255, 0.3)' }} />
            <span style={{ color: 'rgba(255, 255, 255, 0.5)', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', fontSize: '0.8rem' }}>
              Introduction
            </span>
          </div>

          <h3 style={{
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            fontWeight: 800,
            color: '#FFFFFF',
            marginBottom: '2.5rem',
            fontFamily: "'Outfit', sans-serif",
            lineHeight: 1.1,
          }}>
            Building AI tools that<br /> 
            <span style={{ color: 'rgba(100, 140, 255, 1)' }}>matter.</span>
          </h3>

          <div style={{ fontSize: '1.15rem', lineHeight: 1.8, color: 'rgba(255, 255, 255, 0.7)' }}>
            <p style={{ marginBottom: '1.5rem' }}>
              I'm passionate about building AI products that create meaningful impact for users and businesses. 
              As a Technical Product Manager specializing in AI/ML, I bridge the gap between probabilistic 
              models and deterministic business outcomes.
            </p>
            <p style={{ marginBottom: '1.5rem' }}>
              With 4+ years in product management, I've led cross-functional teams to launch AI-powered 
              features across B2B SaaS marketplaces and fintech platforms. I believe in data-driven 
              decision making and user-centric design.
            </p>
            <p style={{ marginBottom: '3rem' }}>
              I specialize in translating complex AI/ML capabilities — from Agentic RAG to Multi-Agent 
              Orchestration — into intuitive product experiences.
            </p>
          </div>

        </motion.div>

        {/* Right: Profile Portrait */}
        <motion.div
          style={{
            position: 'relative',
            opacity: textOpacity,
            scale: useTransform(scrollYProgress, [0.1, 0.3], [0.95, 1]),
          }}
        >
          {/* Decorative Glow */}
          <div style={{
            position: 'absolute',
            top: '10%',
            left: '10%',
            width: '80%',
            height: '80%',
            background: 'rgba(100, 140, 255, 0.3)',
            filter: 'blur(100px)',
            zIndex: -1,
          }} />

          <div style={{
            borderRadius: '32px',
            overflow: 'hidden',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
            aspectRatio: '0.85',
          }}>
            <img 
              src="/profile.jpg" 
              alt="Prasang Karadiya" 
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>

          {/* Floating Metric Label (Micro-animation) */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            style={{
              position: 'absolute',
              bottom: '5%',
              left: '-10%',
              background: 'rgba(10, 10, 15, 0.8)',
              backdropFilter: 'blur(12px)',
              padding: '12px 20px',
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              color: '#FFFFFF',
              fontSize: '0.9rem',
              fontWeight: 600,
              boxShadow: '0 10px 20px rgba(0,0,0,0.3)',
            }}
          >
            🚀 AI Product Architect
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutMe;
