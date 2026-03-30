import React from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';

const Heading = ({ 
  title, 
  subtitle, 
  badge, 
  gradient = "linear-gradient(90deg, #22d3ee, #3b82f6)", 
  centered = true 
}) => {
  const isMobile = useMediaQuery('(max-width: 900px)');

  const gradientStyle = {
    backgroundImage: gradient.includes('linear-gradient') ? gradient : `linear-gradient(to right, #22d3ee, #3b82f6)`,
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
    WebkitTextFillColor: 'transparent',
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: centered ? 'center' : 'flex-start',
      textAlign: centered ? 'center' : 'left',
      marginBottom: isMobile ? '3rem' : '6rem',
      width: '100%'
    }}>
      {badge && (
        <span style={{
          color: 'var(--accent-cyan)',
          fontWeight: 800,
          letterSpacing: '0.25em',
          fontSize: isMobile ? '10px' : '12px',
          textTransform: 'uppercase',
          marginBottom: '1rem',
          opacity: 0.8
        }}>
          {badge}
        </span>
      )}
      
      <h2 style={{
        fontSize: isMobile ? 'clamp(2.5rem, 8vw, 3rem)' : 'clamp(3.5rem, 6vw, 5rem)',
        fontWeight: 900,
        color: 'var(--text-white)',
        lineHeight: 1.1,
        letterSpacing: '-0.02em',
        margin: 0,
        fontFamily: "'Outfit', sans-serif"
      }}>
        {title.split(' ').map((word, i) => {
          const isLastWord = i === title.split(' ').length - 1;
          return (
            <span key={i} style={isLastWord ? gradientStyle : {}}>
              {word}{' '}
            </span>
          );
        })}
      </h2>
      
      <div style={{
        width: isMobile ? '60px' : '80px',
        height: '4px',
        background: gradient.includes('linear-gradient') ? gradient : `linear-gradient(to right, #22d3ee, #3b82f6)`,
        marginTop: isMobile ? '1.5rem' : '2rem',
        marginBottom: isMobile ? '1.5rem' : '2.5rem',
        borderRadius: '100px'
      }} />
      
      {subtitle && (
        <p style={{
          color: 'var(--text-muted)',
          fontSize: isMobile ? '1rem' : '1.25rem',
          maxWidth: '800px',
          fontWeight: 400,
          lineHeight: 1.6,
          margin: 0
        }}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default Heading;
