import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const Cursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const glowRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768 || 'ontouchstart' in window);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);

    // GSAP quickSetter for high-performance direct DOM updates
    const xDotSetter = gsap.quickSetter(dotRef.current, "x", "px");
    const yDotSetter = gsap.quickSetter(dotRef.current, "y", "px");
    const xRingSetter = gsap.quickSetter(ringRef.current, "x", "px");
    const yRingSetter = gsap.quickSetter(ringRef.current, "y", "px");
    const xGlowSetter = gsap.quickSetter(glowRef.current, "x", "px");
    const yGlowSetter = gsap.quickSetter(glowRef.current, "y", "px");

    // Smoothed movement using GSAP ticker
    const mouse = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 }; // Ring position (lerped)
    const ratio = 0.15; // Smoothness factor

    const handleMouseMove = (e) => {
      if (!isVisible) setIsVisible(true);
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      // Update dot instantly
      xDotSetter(mouse.x - 4);
      yDotSetter(mouse.y - 4);
      
      // Update glow relatively instantly
      xGlowSetter(mouse.x - 300);
      yGlowSetter(mouse.y - 300);
    };

    const updatePosition = () => {
      // Lerp ring position for smoothness
      pos.x += (mouse.x - pos.x) * ratio;
      pos.y += (mouse.y - pos.y) * ratio;

      xRingSetter(pos.x - 20);
      yRingSetter(pos.y - 20);
    };

    window.addEventListener('mousemove', handleMouseMove);
    gsap.ticker.add(updatePosition);

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', handleMouseMove);
      gsap.ticker.remove(updatePosition);
    };
  }, [isVisible, isMobile]);

  if (isMobile) return null;

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 9999, opacity: isVisible ? 1 : 0 }}>
      {/* Small Core Dot */}
      <div
        ref={dotRef}
        style={{
          backgroundColor: 'var(--accent-cyan)',
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          position: 'fixed',
          top: 0,
          left: 0,
          willChange: 'transform',
          boxShadow: '0 0 10px var(--accent-cyan)'
        }}
      />
      
      {/* Outer Follower Ring */}
      <div
        ref={ringRef}
        style={{
          border: '1px solid var(--accent-cyan)',
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          position: 'fixed',
          top: 0,
          left: 0,
          opacity: 0.3,
          willChange: 'transform',
        }}
      />

      {/* Subtle Mouse Glow */}
      <div
        ref={glowRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(0, 240, 255, 0.05) 0%, transparent 70%)',
          willChange: 'transform',
          pointerEvents: 'none'
        }}
      />
    </div>
  );
};

export default Cursor;
