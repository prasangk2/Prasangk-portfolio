import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const UIComparison = ({ 
  beforeImage, 
  afterImage, 
  beforeLabel = "Original UI", 
  afterLabel = "Proposed Enhancement",
  aspectRatio = "16/9"
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef(null);
  
  // Handle dragging
  const handleMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX ?? e.touches?.[0]?.clientX;
    if (x === undefined) return;
    
    const position = ((x - rect.left) / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, position)));
  };

  return (
    <div 
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio,
        borderRadius: '24px',
        overflow: 'hidden',
        border: '1px solid var(--glass-border)',
        background: 'var(--bg-obsidian)',
        cursor: 'ew-resize',
        userSelect: 'none',
        boxShadow: '0 30px 60px rgba(0,0,0,0.4)',
        touchAction: 'none'
      }}
      onMouseMove={(e) => e.buttons === 1 && handleMove(e)}
      onTouchMove={handleMove}
      onMouseDown={handleMove}
    >
      {/* After Image (Background) */}
      <img
        src={afterImage}
        alt="After"
        style={{
          position: 'absolute',
          top: 0, left: 0, width: '100%', height: '100%',
          objectFit: 'cover'
        }}
      />

      {/* Before Image (Clipped Overlay) */}
      <div
        style={{
          position: 'absolute',
          top: 0, left: 0, height: '100%',
          width: `${sliderPosition}%`,
          overflow: 'hidden',
          zIndex: 5,
          borderRight: '2px solid rgba(255,255,255,0.2)'
        }}
      >
        <img
          src={beforeImage}
          alt="Before"
          style={{
            position: 'absolute',
            top: 0, left: 0, width: `${(100 / sliderPosition) * 100}%`,
            height: '100%',
            objectFit: 'cover',
            maxWidth: 'none'
          }}
        />
      </div>

      {/* Floating Labels */}
      <div style={{
          position: 'absolute',
          top: '20px', left: '20px',
          padding: '6px 14px',
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(8px)',
          borderRadius: '100px',
          color: 'var(--text-white)',
          fontSize: '10px',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          zIndex: 10,
          opacity: sliderPosition > 10 ? 1 : 0,
          transition: 'opacity 0.3s'
      }}>
        {beforeLabel}
      </div>

      <div style={{
          position: 'absolute',
          top: '20px', right: '20px',
          padding: '6px 14px',
          background: 'var(--accent-cyan)',
          borderRadius: '100px',
          color: 'var(--bg-obsidian)',
          fontSize: '10px',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          zIndex: 10,
          opacity: sliderPosition < 90 ? 1 : 0,
          transition: 'opacity 0.3s'
      }}>
        {afterLabel}
      </div>

      {/* Draggable Handle */}
      <motion.div
        style={{
          position: 'absolute',
          top: 0,
          left: `${sliderPosition}%`,
          width: '4px',
          height: '100%',
          background: 'var(--accent-cyan)',
          zIndex: 20,
          transform: 'translateX(-50%)'
        }}
      >
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '50px',
          height: '50px',
          background: 'var(--accent-cyan)',
          border: '4px solid rgba(0,0,0,0.3)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 30px rgba(0, 240, 255, 0.4)'
        }}>
          <div style={{ color: 'var(--bg-obsidian)', fontWeight: 900, fontSize: '18px' }}>↔</div>
        </div>
      </motion.div>
    </div>
  );
};

export default UIComparison;
