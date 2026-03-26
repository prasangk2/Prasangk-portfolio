import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const Hero = () => {
  const { scrollY } = useScroll();

  // We use absolute scrollY values for high precision and to avoid offset bugs.
  // Assuming 100vh is roughly 800px on most screens, 300vh is 2400px.
  
  // Phase 1: "WHO AM I?" 
  // Stays fully opaque from 0 to 500px, then fades by 900px
  const opacity1 = useTransform(scrollY, [0, 500, 900], [1, 1, 0]);
  const scale1 = useTransform(scrollY, [0, 500, 900], [1, 1, 0.8]);
  const y1 = useTransform(scrollY, [0, 500, 900], [0, 0, -50]);

  // Phase 2: "AI PRODUCT MANAGER"
  // Fades in starting at 800px, fully visible by 1200px, stays until 2200px
  const opacity2 = useTransform(scrollY, [800, 1200, 2200, 2600], [0, 1, 1, 0]);
  const scale2 = useTransform(scrollY, [800, 1200, 2200, 2600], [0.8, 1, 1, 0.9]);
  const y2 = useTransform(scrollY, [800, 1200, 2200, 2600], [50, 0, 0, -30]);

  // Global Text Color (Inverts based on App.jsx background transition)
  // App.jsx transitions from 100px to 1000px. We match that here.
  const textColor = useTransform(
    scrollY,
    [300, 800],
    ['#FFFFFF', '#FFFFFF']
  );

  // Socials/CTA
  // Appear slightly after the second headline starts fading in
  const socialOpacity = useTransform(scrollY, [1100, 1400], [0, 1]);
  const socialY = useTransform(scrollY, [1100, 1400], [40, 0]);

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        height: '300vh', // Keep the height for scroll room
        overflow: 'visible',
      }}
    >

      {/* Sticky Content Wrapper */}
      <div style={{
        position: 'sticky',
        top: 0,
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1,
        overflow: 'hidden',
      }}>
        {/* Headline 1: "WHO AM I ?" */}
        <motion.h1
          style={{
            opacity: opacity1,
            scale: scale1,
            y: y1,
            color: textColor,
            position: 'absolute',
            fontSize: 'clamp(4rem, 15vw, 12rem)',
            fontWeight: 900,
            fontFamily: "'Outfit', sans-serif",
            letterSpacing: '-0.03em',
            textTransform: 'uppercase',
            textAlign: 'center',
            width: '100%',
            userSelect: 'none',
            pointerEvents: 'none'
          }}
        >
          WHO AM I ?
        </motion.h1>

        {/* Headline 2: "AI PRODUCT MANAGER" */}
        <motion.h1
          style={{
            opacity: opacity2,
            scale: scale2,
            y: y2,
            color: textColor,
            position: 'absolute',
            fontSize: 'clamp(2.5rem, 10vw, 8.5rem)',
            fontWeight: 900,
            fontFamily: "'Outfit', sans-serif",
            letterSpacing: '-0.02em',
            textTransform: 'uppercase',
            textAlign: 'center',
            width: '100%',
            userSelect: 'none',
            pointerEvents: 'none'
          }}
        >
          AI PRODUCT MANAGER
        </motion.h1>

        {/* Social Content + CTA */}
        <motion.div
          style={{
            opacity: socialOpacity,
            y: socialY,
            position: 'absolute',
            bottom: '12vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '2.5rem',
          }}
        >
          <div style={{ display: 'flex', gap: '2rem' }}>
            <SocialLink href="https://www.linkedin.com/in/prasangk/" color={textColor}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </SocialLink>
            <SocialLink href="https://github.com/prasangk2" color={textColor}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
            </SocialLink>
            <SocialLink href="https://medium.com/@prasangk2" color={textColor}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.54 12a6.8 6.8 0 11-6.77-6.82A6.77 6.77 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42s-3.38-2.88-3.38-6.42 1.51-6.42 3.38-6.42 3.38 2.88 3.38 6.42zM24 12c0 3.17-.53 5.75-1.19 5.75s-1.19-2.58-1.19-5.75.53-5.75 1.19-5.75 1.19 2.58 1.19 5.75z"></path>
              </svg>
            </SocialLink>
            <SocialLink href="mailto:prasangkaradiya@gmail.com" color={textColor}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
            </SocialLink>
          </div>

          <motion.a
            href="/Prasang-Karadiya-Resume_2026.pdf"
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: '16px 48px',
              backgroundColor: textColor,
              color: useTransform(textColor, (val) => val.toLowerCase() === '#ffffff' ? '#000000' : '#FFFFFF'),
              fontSize: '0.9rem',
              fontWeight: 800,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              borderRadius: '100px',
              cursor: 'pointer',
              boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
              transition: 'background-color 0.2s, color 0.2s',
            }}
          >
            VIEW RESUME
          </motion.a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          style={{ opacity: opacity1 }}
          className="scroll-indicator-wrapper"
        >
          <div style={{
            position: 'absolute',
            bottom: '4vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px',
          }}>
            <div style={{
              width: '28px',
              height: '46px',
              border: `2px solid currentColor`,
              borderRadius: '14px',
              display: 'flex',
              justifyContent: 'center',
              paddingTop: '8px',
              color: textColor
            }}>
              <motion.div
                animate={{ y: [0, 14, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                style={{
                  width: '4px',
                  height: '8px',
                  background: 'currentColor',
                  borderRadius: '2px',
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const SocialLink = ({ href, children, color }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ scale: 1.1, backgroundColor: 'rgba(100, 140, 255, 0.1)' }}
    style={{
      width: '56px',
      height: '56px',
      borderRadius: '50%',
      border: '1px solid rgba(128, 128, 128, 0.3)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: color,
      cursor: 'pointer',
      transition: 'all 0.3s ease',
    }}
  >
    {children}
  </motion.a>
);

export default Hero;
