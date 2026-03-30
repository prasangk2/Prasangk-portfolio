import React from 'react';
import { motion } from 'framer-motion';

const VaultGrid = () => {
  return (
    <section id="vault" style={{ padding: 'var(--section-padding)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
          <div>
            <h2 style={{ fontSize: '2.5rem', color: 'var(--text-white)', fontWeight: 800 }}>
              The <span style={{
                backgroundImage: 'linear-gradient(90deg, #22d3ee, #3b82f6)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                WebkitTextFillColor: 'transparent',
              }}>Vault</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginTop: '0.5rem' }}>
              Snippets, teardowns, and tactical articles.
            </p>
          </div>
          <a href="#" style={{ color: 'var(--accent-cyan)', textDecoration: 'none', fontWeight: 'bold' }}>View All →</a>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '1.5rem' 
        }}>
          
          <VaultItem 
            type="Growth Teardown" 
            title="Groww: Solving the trust deficit in retail investing" 
            date="Mar 2024" 
            href="#"
          />
          <VaultItem 
            type="Product Strategy" 
            title="SaaS Onboarding at Safari: Friction vs Security" 
            date="Jan 2024" 
            href="#"
          />
          <VaultItem 
            type="Architecture" 
            title="Why Multi-Agent systems fail in production (and how to fix them)" 
            date="Nov 2023" 
            href="#"
          />
          <VaultItem 
            type="UI/UX Case" 
            title="Netflix Theatres: A Cinematic Transformation" 
            date="Aug 2023" 
            href="/projects/netflix-theatres"
          />
        </div>
      </div>
    </section>
  );
};

const VaultItem = ({ type, title, date, href }) => {
  const content = (
    <motion.div
      whileHover={{ y: -5, background: 'var(--glass-bg-hover)' }}
      style={{
        padding: '2rem',
        background: 'var(--glass-bg)',
        border: '1px solid var(--glass-border)',
        borderRadius: '12px',
        cursor: 'pointer',
        transition: 'border 0.3s',
        height: '100%',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--accent-purple)', fontWeight: 'bold', textTransform: 'uppercase' }}>{type}</span>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{date}</span>
      </div>
      <h3 style={{ fontSize: '1.2rem', color: 'var(--text-silver)', lineHeight: 1.4, margin: 0 }}>
        {title}
      </h3>
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} style={{ textDecoration: 'none', color: 'inherit' }}>
        {content}
      </a>
    );
  }

  return content;
};

export default VaultGrid;
