import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import Magnetic from './Magnetic';
import { SOCIAL, CONTACT } from '../../constants';

const Hero = () => {
  const isMobile = useMediaQuery('(max-width: 900px)');
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const title1Ref = useRef(null);
  const title2Ref = useRef(null);
  const footerRef = useRef(null);

  useEffect(() => {
    let ctx;
    
    const init = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        // Pinning the main container
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "+=200%",
          pin: containerRef.current,
          pinSpacing: true, // Crucial fix for layout overlap issues
          scrub: 1,
        });

        // Animation Timeline
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=200%",
            scrub: 1,
          }
        });

        // Toggle visibility hidden -> visible when GSAP starts
        gsap.set([title2Ref.current, footerRef.current], { visibility: 'visible' });

        // Initial animation state
        gsap.set(title2Ref.current, { opacity: 0, scale: 0.8, y: 50 });
        gsap.set(footerRef.current, { opacity: 0, y: 50 });

        // Step 1: WHO AM I? fades out, scale down
        tl.to(title1Ref.current, { 
          opacity: 0, 
          scale: 0.8, 
          y: -50, 
          duration: 1 
        }, 0);

        // Step 2: AI PRODUCT MANAGER fades in
        tl.to(title2Ref.current, { 
          opacity: 1, 
          scale: 1, 
          y: 0, 
          duration: 1 
        }, 0.4);

        // Step 3: Socials & CTA fade in
        tl.to(footerRef.current, { 
          opacity: 1, 
          y: 0, 
          duration: 0.6 
        }, 0.7);

      }, sectionRef);
    };

    init();

    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  const textColor = 'var(--text-white)';

  return (
    <section
      ref={sectionRef}
      id="hero"
      style={{
        position: 'relative',
        width: '100%',
        height: '300vh',
        overflow: 'visible'
      }}
    >
      <div 
        ref={containerRef}
        style={{
            height: '100vh',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden'
        }}
      >
        {/* Headline 1: "WHO AM I ?" */}
        <h1
          ref={title1Ref}
          onDoubleClick={() => {
            window.scrollTo({ top: window.innerHeight * 1.5, behavior: 'smooth' });
          }}
          style={{
            position: 'absolute',
            fontWeight: 900,
            textTransform: 'uppercase',
            textAlign: 'center',
            width: '100%',
            userSelect: 'none',
            letterSpacing: '-0.05em',
            lineHeight: 1,
            fontSize: isMobile ? 'clamp(3rem, 12vw, 5rem)' : 'clamp(4rem, 15vw, 12rem)',
            color: textColor,
            margin: 0,
            opacity: 1, // Explicitly visible
            cursor: 'default'
          }}
        >
          WHO AM I ?
        </h1>

        {/* Headline 2: "AI PRODUCT MANAGER" */}
        <h1
          ref={title2Ref}
          style={{
            position: 'absolute',
            fontWeight: 900,
            textTransform: 'uppercase',
            textAlign: 'center',
            width: '100%',
            userSelect: 'none',
            pointerEvents: 'none',
            letterSpacing: '-0.04em',
            lineHeight: 0.9,
            fontSize: isMobile ? 'clamp(2rem, 8vw, 3.5rem)' : 'clamp(2.5rem, 10vw, 8.5rem)',
            color: textColor,
            margin: 0,
            opacity: 0, // Hidden until GSAP starts
            visibility: 'hidden', // Static hide for race conditions
            transform: 'scale(0.8) translateY(50px)' // Initial state matches GSAP
          }}
        >
          AI PRODUCT MANAGER
        </h1>

        {/* Social Content + CTA */}
        <div
          ref={footerRef}
          style={{
            position: 'absolute',
            bottom: isMobile ? '15vh' : '10vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: isMobile ? '2rem' : '3.5rem',
            opacity: 0, // Hidden until GSAP starts
            visibility: 'hidden', // Static hide for race conditions
            transform: 'translateY(50px)' // Initial state matches GSAP
          }}
        >
          <div style={{ display: 'flex', gap: isMobile ? '1.5rem' : '2.5rem' }}>
            <Magnetic>
              <SocialLink href={SOCIAL.linkedin} color={textColor} isMobile={isMobile}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </SocialLink>
            </Magnetic>
            <Magnetic>
              <SocialLink href={SOCIAL.github} color={textColor} isMobile={isMobile}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                </svg>
              </SocialLink>
            </Magnetic>
            <Magnetic>
              <SocialLink href={SOCIAL.medium} color={textColor} isMobile={isMobile}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zM20.96 12c0 3.54-1.51 6.41-3.38 6.41s-3.38-2.87-3.38-6.41 1.51-6.41 3.38-6.41 3.38 2.87 3.38 6.41zM24 12c0 3.17-.53 5.75-1.19 5.75s-1.19-2.58-1.19-5.75.53-5.75 1.19-5.75S24 8.83 24 12z" />
                </svg>
              </SocialLink>
            </Magnetic>
            <Magnetic>
              <SocialLink href={`mailto:${CONTACT.email}`} color={textColor} isMobile={isMobile}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </SocialLink>
            </Magnetic>
          </div>

          <Magnetic>
            <a
              href={CONTACT.resume}
              download
              style={{
                display: 'inline-block',
                padding: isMobile ? '16px 36px' : '22px 60px',
                background: '#FFFFFF',
                color: '#000000',
                fontSize: isMobile ? '13px' : '15px',
                fontWeight: 800,
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                borderRadius: '100px',
                cursor: 'pointer',
                boxShadow: '0 20px 50px rgba(255,255,255,0.15)',
                transition: 'all 0.3s ease',
                textAlign: 'center',
                whiteSpace: 'nowrap'
              }}
              onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.boxShadow = '0 20px 60px rgba(255,255,255,0.25)'; }}
              onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 20px 50px rgba(255,255,255,0.15)'; }}
            >
              VIEW RESUME
            </a>
          </Magnetic>
        </div>

        {/* Mouse Scroll Indicator */}
        <div 
          style={{
            position: 'absolute',
            bottom: '2rem',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            opacity: 0.6
          }}
        >
          <div style={{
            width: '26px',
            height: '42px',
            borderRadius: '100px',
            border: '2px solid rgba(255,255,255,0.4)',
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            paddingTop: '6px'
          }}>
            <motion.div 
              animate={{ 
                y: [0, 12, 0],
                opacity: [0, 1, 0]
              }}
              transition={{ 
                duration: 1.5, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              style={{
                width: '4px',
                height: '8px',
                borderRadius: '100px',
                background: 'var(--text-white)'
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const SocialLink = React.forwardRef(({ href, children, color, isMobile }, ref) => (
  <a
    ref={ref}
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    style={{ 
        width: isMobile ? '48px' : '60px', 
        height: isMobile ? '48px' : '60px', 
        borderRadius: '50%', 
        border: '1px solid rgba(255,255,255,0.2)', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        transition: 'all 0.3s ease', 
        background: 'rgba(255,255,255,0.05)',
        color: color,
        textDecoration: 'none'
    }}
    onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'; }}
    onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; }}
  >
    {children}
  </a>
));

export default Hero;
