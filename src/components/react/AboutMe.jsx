import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useMediaQuery } from '../../hooks/useMediaQuery';

const AboutMe = () => {
  const containerRef = useRef(null);
  const isMobile = useMediaQuery('(max-width: 900px)');
  const [imgError, setImgError] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const textOpacity = useTransform(scrollYProgress, [0, 0.25], [0, 1]);
  const textTranslate = useTransform(scrollYProgress, [0, 0.25], [40, 0]);

  const sectionPadding = isMobile ? '60px 5%' : '120px 5%';

  return (
    <section 
      id="about" 
      ref={containerRef}
      style={{
        position: 'relative',
        minHeight: isMobile ? 'auto' : '100vh',
        padding: sectionPadding,
        background: 'transparent',
        overflow: 'hidden',
      }}
    >
      {/* Decorative Giant "ABOUT ME" Background text */}
      {!isMobile && (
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
            color: 'var(--glass-border)',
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
      )}

      {/* Main Content Grid */}
      <div style={{
        maxWidth: '1300px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : 'minmax(0, 1.2fr) minmax(0, 0.8fr)',
        gap: isMobile ? '3rem' : '6rem',
        alignItems: 'center',
        position: 'relative',
        zIndex: 1,
      }}>
        
        {/* Profile Portrait - Reordered to Top on Mobile */}
        <motion.div
          style={{
            position: 'relative',
            opacity: textOpacity,
            scale: useTransform(scrollYProgress, [0.1, 0.3], [0.95, 1]),
            order: isMobile ? -1 : 1
          }}
        >
          {/* Decorative Glow */}
          <div style={{
            position: 'absolute',
            top: '10%',
            left: '10%',
            width: '80%',
            height: '80%',
            background: 'rgba(var(--accent-cyan-rgb), 0.1)',
            filter: 'blur(100px)',
            zIndex: -1,
          }} />

          <div style={{
            borderRadius: '32px',
            overflow: 'hidden',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
            aspectRatio: '0.85',
            background: 'var(--glass-bg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {!imgError ? (
              <img 
                src="/profile.png" 
                alt="Prasang Karadiya" 
                onError={() => setImgError(true)}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            ) : (
              <div style={{ 
                width: '100%', 
                height: '100%', 
                background: 'linear-gradient(45deg, #0a0a0f, #1e1e2d)', 
                display: 'flex', 
                flexDirection: 'column',
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'rgba(255,255,255,0.2)'
              }}>
                <span style={{ fontSize: '3.5rem', fontWeight: 800, letterSpacing: '0.1em', color: 'var(--text-white)' }}>PK</span>
                <span style={{ fontSize: '0.8rem', marginTop: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>Image Pending</span>
              </div>
            )}
          </div>

          {!isMobile && (
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              style={{
                position: 'absolute',
                bottom: '5%',
                left: '-10%',
                background: 'var(--bg-obsidian-light)',
                backdropFilter: 'blur(12px)',
                padding: '12px 20px',
                borderRadius: '16px',
                border: '1px solid var(--glass-border)',
                color: 'var(--text-white)',
                fontSize: '0.9rem',
                fontWeight: 600,
                boxShadow: '0 10px 20px rgba(0,0,0,0.3)',
              }}
            >
              🚀 AI Product Architect
            </motion.div>
          )}
        </motion.div>

        {/* Bio Content */}
        <motion.div
          style={{
            opacity: textOpacity,
            y: textTranslate,
            order: isMobile ? 1 : 0
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ width: '40px', height: '2px', background: 'var(--glass-border)' }} />
            <span style={{ color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', fontSize: '0.8rem' }}>
              Introduction
            </span>
          </div>

          <h3 style={{
            fontSize: isMobile ? '2.5rem' : 'clamp(2rem, 4vw, 3.5rem)',
            fontWeight: 800,
            color: 'var(--text-white)',
            marginBottom: '2rem',
            fontFamily: "'Outfit', sans-serif",
            lineHeight: 1.1,
          }}>
            Building AI tools that<br /> 
            <span style={{ color: 'rgba(100, 140, 255, 1)' }}>matter.</span>
          </h3>

          <div style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--text-silver)' }}>
            <p style={{ marginBottom: '1.2rem' }}>
              I'm passionate about building AI products that create meaningful impact for users and businesses. 
              As a Technical Product Manager specializing in AI/ML, I bridge the gap between probabilistic 
              models and deterministic business outcomes.
            </p>
            <p style={{ marginBottom: '1.2rem' }}>
              With 4+ years in product management, I've led cross-functional teams to launch AI-powered 
              features across B2B SaaS marketplaces and fintech platforms. I believe in data-driven 
              decision making and user-centric design.
            </p>
            <p style={{ marginBottom: '0' }}>
              I specialize in translating complex AI/ML capabilities — from Agentic RAG to Multi-Agent 
              Orchestration — into intuitive product experiences.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutMe;
