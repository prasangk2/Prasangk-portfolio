import React from 'react';
import { motion } from 'framer-motion';

const EvidenceNode = ({ type = "twitter", author = "@user", content = "Default content", date = "May 2024" }) => {
  const isTwitter = type === "twitter";
  
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid var(--glass-border)',
        borderRadius: '20px',
        padding: '1.5rem',
        backdropFilter: 'blur(12px)',
        position: 'relative',
        maxWidth: '400px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <div style={{ 
            width: '32px', height: '32px', 
            borderRadius: '50%', 
            background: 'linear-gradient(135deg, var(--accent-cyan), #3b82f6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '12px'
          }}>
            👤
          </div>
          <div>
            <div style={{ color: 'var(--text-white)', fontWeight: 800, fontSize: '13px' }}>{author}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '10px' }}>{type} evidence</div>
          </div>
        </div>
        <div style={{ color: 'var(--text-muted)', fontSize: '10px' }}>{date}</div>
      </div>
      
      <p style={{
        color: 'var(--text-silver)',
        fontSize: '0.9rem',
        lineHeight: 1.6,
        margin: 0,
        fontStyle: 'italic'
      }}>
        "{content}"
      </p>
      
      {isTwitter && (
        <div style={{ 
          position: 'absolute', 
          top: '15px', right: '15px', 
          color: '#1DA1F2', 
          fontSize: '16px' 
        }}>
          𝕏
        </div>
      )}
    </motion.div>
  );
};

export default EvidenceNode;
